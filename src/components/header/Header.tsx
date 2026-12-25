import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Header.scss";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { EmbeddedCardSearchDialog } from "../embeddedCardSearchDialog/EmbeddedCardSearchDialog";
import { doc, getDoc } from "firebase/firestore";
import LoginModal from "../loginmodal/Loginmodal";
import Button from "../button/Button";
import { useAuth } from "../../context/authContextValue";
import { db } from "../../firebase";
import { useInitials } from "../../hooks/useInitials";
import { useCredits, useMembershipSubscription } from "../../subscriptions";
import { BrandMark } from "../brand/BrandMark";
import { AccountDropdown } from "./AccountDropdown";
import { DISABLE_CARD_AI_ANALYSIS } from "../../config/cardFeatures";
import { useEbayCredits } from "../../ebay/useEbayCredits";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const COMPACT_NAV = "(max-width: 56rem)";

function formatAccountName(value?: string | null) {
  const name = value?.trim();
  if (!name) return "";
  return name
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export const Header: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileLayerRef = useRef<HTMLDivElement>(null);
  const [mobileNavState, setMobileNavState] = useState({
    open: false,
    pathname: location.pathname,
  });
  const closeMobileNav = useCallback(
    () => setMobileNavState({ open: false, pathname: location.pathname }),
    [location.pathname],
  );
  const handleCompactNavChange = useCallback(
    (matches: boolean) => {
      if (matches) return;
      setMobileNavState((current) =>
        current.open ? { open: false, pathname: location.pathname } : current,
      );
    },
    [location.pathname],
  );
  useMediaQuery(COMPACT_NAV, handleCompactNavChange);
  const [isScrolled, setIsScrolled] = useState(false);
  const [profileName, setProfileName] = useState<{
    uid: string;
    firstName: string;
  } | null>(null);
  const mobileNavOpen =
    mobileNavState.open && mobileNavState.pathname === location.pathname;
  const { subscription } = useMembershipSubscription();
  const { creditsRemaining } = useCredits(subscription);
  const { credits: ebayCredits } = useEbayCredits();

  const savedFirstName =
    profileName?.uid === user?.uid ? (profileName?.firstName ?? "") : "";
  const accountInitial = useInitials(
    savedFirstName || user?.displayName || user?.email,
  );
  const accountLabel =
    formatAccountName(savedFirstName || user?.displayName) ||
    formatAccountName(user?.email?.split("@")[0]) ||
    "Account";
  const cardsRouteActive =
    location.pathname === "/explore" ||
    location.pathname.startsWith("/card/") ||
    location.pathname === "/sealed" ||
    location.pathname.startsWith("/sealed/");

  useEffect(() => {
    let ignore = false;
    if (!user) return;

    const loadFirstName = async () => {
      try {
        const userSnapshot = await getDoc(doc(db, "users", user.uid));
        const firstName = userSnapshot.data()?.firstName;
        if (!ignore) {
          setProfileName({
            uid: user.uid,
            firstName: typeof firstName === "string" ? firstName : "",
          });
        }
      } catch {
        if (!ignore) setProfileName({ uid: user.uid, firstName: "" });
      }
    };

    void loadFirstName();
    return () => {
      ignore = true;
    };
  }, [user]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.altKey || event.shiftKey) return;
      if (
        event.key.toLowerCase() !== "k" ||
        (!event.ctrlKey && !event.metaKey)
      ) {
        return;
      }
      event.preventDefault();
      if (!searchOpen && document.querySelector('[aria-modal="true"]')) {
        return;
      }
      setSearchOpen((isOpen) => !isOpen);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 4);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const layer = mobileLayerRef.current;
    const toggle = menuToggleRef.current;
    layer
      ?.querySelector<HTMLElement>(
        ".header__mobile-nav a, .header__mobile-nav button",
      )
      ?.focus({ preventScroll: true });

    const trapElements = () => {
      const inLayer = layer
        ? Array.from(
            layer.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]):not(.header__mobile-backdrop), [tabindex]:not([tabindex="-1"]):not(.header__mobile-backdrop)',
            ),
          )
        : [];
      return [toggle, ...inLayer].filter((element): element is HTMLElement =>
        Boolean(element),
      );
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileNavState({ open: false, pathname: location.pathname });
        return;
      }
      if (event.key !== "Tab") return;

      const elements = trapElements();
      if (elements.length === 0) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      const active = document.activeElement;
      const inTrap = elements.includes(active as HTMLElement);
      if (event.shiftKey && (active === first || !inTrap)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !inTrap)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (toggle?.isConnected) {
        toggle.focus({ preventScroll: true });
      }
    };
  }, [location.pathname, mobileNavOpen]);

  const creditsAriaLabel = `${DISABLE_CARD_AI_ANALYSIS ? "" : `${creditsRemaining} AI credits remaining; `}${ebayCredits?.unlimited ? "Unlimited Market credits" : ebayCredits ? `${ebayCredits.creditsRemaining} Market credits remaining` : "Market credit balance unavailable"}. View credits`;

  const creditsContent = (
    <>
      <span className="header__credits-full">
        {!DISABLE_CARD_AI_ANALYSIS && (
          <>
            <span className="header__credits-balance">
              <strong>{creditsRemaining}</strong> AI{" "}
              {creditsRemaining === 1 ? "credit" : "credits"}
            </span>
            <span className="header__credits-separator" aria-hidden="true" />
          </>
        )}
        <span
          className={`header__credits-balance${ebayCredits?.unlimited ? " header__credits-balance--unlimited" : ""}`}
        >
          <strong>
            {ebayCredits?.unlimited
              ? "∞"
              : (ebayCredits?.creditsRemaining ?? "—")}
          </strong>{" "}
          Market{" "}
          {!ebayCredits?.unlimited && ebayCredits?.creditsRemaining === 1
            ? "credit"
            : "credits"}
        </span>
      </span>
      <span aria-hidden="true" className="header__credits-compact">
        {!DISABLE_CARD_AI_ANALYSIS && (
          <>
            <strong>{creditsRemaining}</strong>
            <span className="header__credits-compact-sep">·</span>
          </>
        )}
        <strong>
          {ebayCredits?.unlimited
            ? "∞"
            : (ebayCredits?.creditsRemaining ?? "—")}
        </strong>
      </span>
    </>
  );

  return (
    <header
      className={`header${!user ? " header--guest" : ""}${isScrolled ? " header--scrolled" : ""}${mobileNavOpen ? " header--menu-open" : ""}`}
    >
      <div className="nav-container">
        <div className="header__left">
          <Link to="/" className="logo" aria-label="Pokélyzer home">
            <span className="logo__mark" aria-hidden="true">
              <BrandMark className="logo__mark-svg" />
            </span>
            <span className="logo__text">Pokélyzer</span>
          </Link>
        </div>

        <nav className="nav-links" aria-label="Main">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-links__item${isActive ? " nav-links__item--active" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/market"
            className={({ isActive }) =>
              `nav-links__item${isActive ? " nav-links__item--active" : ""}`
            }
          >
            Market
          </NavLink>
          <Link
            to="/explore"
            aria-current={cardsRouteActive ? "page" : undefined}
            className={`nav-links__item${cardsRouteActive ? " nav-links__item--active" : ""}`}
          >
            Explore
          </Link>
          <NavLink
            to="/set"
            className={({ isActive }) =>
              `nav-links__item${isActive ? " nav-links__item--active" : ""}`
            }
          >
            Sets
          </NavLink>
          <NavLink
            to="/grading-calculator"
            className={({ isActive }) =>
              `nav-links__item${isActive ? " nav-links__item--active" : ""}`
            }
          >
            Grading
          </NavLink>
          <NavLink
            to="/portfolio"
            className={({ isActive }) =>
              `nav-links__item${isActive ? " nav-links__item--active" : ""}`
            }
          >
            Portfolio
          </NavLink>
        </nav>

        <div className="btn-container">
          <button
            aria-expanded={searchOpen}
            aria-keyshortcuts="Control+K"
            aria-label="Search"
            className="header__search"
            onClick={() => setSearchOpen(true)}
            ref={searchTriggerRef}
            type="button"
          >
            <Search aria-hidden="true" size={15} strokeWidth={2} />
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>
          {user ? (
            <>
              <Link
                to="/profile"
                className="header__credits"
                title="View credits"
                aria-label={creditsAriaLabel}
              >
                {creditsContent}
              </Link>
              <AccountDropdown
                key={`${user.uid}:${location.key}`}
                initial={accountInitial}
                label={accountLabel}
              />
            </>
          ) : (
            <div className="header__guest-actions">
              <span className="header__signup-action">
                <Button
                  fill="ghost"
                  size="medium"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </Button>
              </span>
              <span className="header__login-action">
                <Button
                  fill="solid"
                  size="medium"
                  onClick={() => setOpen(true)}
                >
                  Log in
                </Button>
              </span>
            </div>
          )}
          <button
            aria-controls="header-mobile-navigation"
            aria-expanded={mobileNavOpen}
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            className="header__menu-toggle"
            onClick={() =>
              setMobileNavState({
                open: !mobileNavOpen,
                pathname: location.pathname,
              })
            }
            ref={menuToggleRef}
            type="button"
          >
            {mobileNavOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {mobileNavOpen && (
        <div className="header__mobile-layer" ref={mobileLayerRef}>
          <button
            aria-label="Dismiss menu"
            className="header__mobile-backdrop"
            onClick={closeMobileNav}
            type="button"
          />
          <div className="header__mobile-panel" id="header-mobile-navigation">
            <nav aria-label="Mobile" className="header__mobile-nav">
              <NavLink to="/" end onClick={closeMobileNav}>
                Home
              </NavLink>
              <NavLink to="/market" onClick={closeMobileNav}>
                Market
              </NavLink>
              <Link
                aria-current={cardsRouteActive ? "page" : undefined}
                className={cardsRouteActive ? "active" : undefined}
                onClick={closeMobileNav}
                to="/explore"
              >
                Explore
              </Link>
              <NavLink to="/set" onClick={closeMobileNav}>
                Explore sets
              </NavLink>
              <NavLink to="/grading-calculator" onClick={closeMobileNav}>
                Grading
              </NavLink>
              <NavLink to="/portfolio" onClick={closeMobileNav}>
                Portfolio
              </NavLink>
              {user ? (
                <NavLink to="/profile" onClick={closeMobileNav}>
                  Account
                </NavLink>
              ) : (
                <>
                  <NavLink to="/signup" onClick={closeMobileNav}>
                    Sign up
                  </NavLink>
                  <button
                    onClick={() => {
                      closeMobileNav();
                      setOpen(true);
                    }}
                    type="button"
                  >
                    Log in
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
      <LoginModal isOpen={open} onClose={() => setOpen(false)} />
      <EmbeddedCardSearchDialog
        ariaLabel="Search cards"
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        returnFocusRef={searchTriggerRef}
      />
    </header>
  );
};
