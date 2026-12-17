import { ArrowLeft, Home } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/button/Button";
import "./NotFound.scss";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hasAppNavigationHistory = location.key !== "default";

  return (
    <section
      aria-labelledby="not-found-title"
      className="not-found default-container ui-render-fade"
    >
      <h1 id="not-found-title">Page not found.</h1>
      <p>
        The address may be outdated, or the page may have moved somewhere else.
      </p>
      <div className="not-found__actions">
        <Button
          fill="ghost"
          fitContent
          onClick={() => {
            if (hasAppNavigationHistory) navigate(-1);
            else navigate("/");
          }}
        >
          {hasAppNavigationHistory ? (
            <>
              <ArrowLeft aria-hidden="true" /> Back
            </>
          ) : (
            <>
              <Home aria-hidden="true" /> Home
            </>
          )}
        </Button>
      </div>
    </section>
  );
};

export default NotFound;
