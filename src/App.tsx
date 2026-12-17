import { lazy, Suspense, type ReactNode } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Homepage from "./pages/homepage/Homepage";
import NotFound from "./pages/notfound/NotFound";
import { LoadingState } from "./components/loadingState/LoadingState";

const Search = lazy(() => import("./pages/search/Search"));
const Market = lazy(() => import("./pages/market/Market"));
const SetExplorer = lazy(() => import("./pages/set/Set"));
const Cardview = lazy(() => import("./pages/pokemonDetails/PokemonDetails"));
const SealedDetails = lazy(() => import("./pages/sealedDetails/SealedDetails"));
const Profile = lazy(() => import("./pages/profile/Profile"));
const GradingCalculatorPage = lazy(
  () => import("./pages/gradingCalculator/GradingCalculatorPage"),
);
const Portfolio = lazy(() => import("./pages/portfolio/Portfolio"));
const SignUp = lazy(() => import("./pages/signup/Signup"));
const Admin = lazy(() => import("./pages/admin/Admin"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/legal/TermsOfService"));
const DataDisclaimer = lazy(() => import("./pages/legal/DataDisclaimer"));
const Contact = lazy(() => import("./pages/contact/Contact"));

function withRouteLoader(children: ReactNode, loadingMessage?: string) {
  return (
    <Suspense
      fallback={
        <LoadingState className="route-loading">{loadingMessage}</LoadingState>
      }
    >
      {children}
    </Suspense>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Homepage />} />
        <Route
          path="explore"
          element={withRouteLoader(<Search showSearchSection={false} />)}
        />
        <Route
          path="market"
          element={withRouteLoader(<Market />, "Loading market data")}
        />
        <Route path="set" element={withRouteLoader(<SetExplorer />)} />
        <Route path="card/:id" element={withRouteLoader(<Cardview />)} />
        <Route
          path="sealed"
          element={withRouteLoader(<Search initialProductType="sealed" />)}
        />
        <Route path="sealed/:id" element={withRouteLoader(<SealedDetails />)} />
        <Route path="signup" element={withRouteLoader(<SignUp />)} />
        <Route path="profile" element={withRouteLoader(<Profile />)} />
        <Route
          path="grading-calculator"
          element={withRouteLoader(<GradingCalculatorPage />)}
        />
        <Route path="portfolio" element={withRouteLoader(<Portfolio />)} />
        <Route
          path="portfolio/demo"
          element={withRouteLoader(<Portfolio demo />)}
        />
        <Route path="admin" element={withRouteLoader(<Admin />)} />
        <Route path="privacy" element={withRouteLoader(<PrivacyPolicy />)} />
        <Route path="terms" element={withRouteLoader(<TermsOfService />)} />
        <Route
          path="data-disclaimer"
          element={withRouteLoader(<DataDisclaimer />)}
        />
        <Route path="contact" element={withRouteLoader(<Contact />)} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
