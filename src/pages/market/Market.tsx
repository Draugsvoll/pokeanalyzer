import { NewsLane } from "../../components/newslane/Newslane";
import { MarketOpportunities } from "./MarketOpportunities";
import "./Market.scss";

export default function Market() {
  return (
    <div className="page-container market-page">
      <header className="market-page__header">
        <h1>Market Summary</h1>
      </header>
      <NewsLane sections="all" />
      <MarketOpportunities />
    </div>
  );
}
