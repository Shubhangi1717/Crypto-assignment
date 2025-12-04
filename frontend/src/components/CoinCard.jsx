import { Link } from "react-router-dom";

export default function CoinCard({ coin, rank }) {
  const change = parseFloat(coin.price_change_percentage_24h) || 0;
  const isPositive = change >= 0;

  return (
    <Link to={`/${coin.id}`} className="text-decoration-none hover-lift">
      <div className="card bg-dark text-white border-0 h-100 position-relative overflow-hidden shadow-lg">
        <div
          className="position-absolute top-0 start-0 w-100 h-100 opacity-50"
          style={{
            background: isPositive
              ? "linear-gradient(135deg, #11998e, #38ef7d)"
              : "linear-gradient(135deg, #ff512f, #dd2476)",
          }}
        />

        <div className="card-body position-relative">
          <div className="d-flex justify-content-between">
            <h5 className="card-title fw-bold fs-4 mb-2">{coin.name}</h5>
            <span className="text-white-50 fw-bold">
              {coin.symbol.toUpperCase()}
            </span>
          </div>
          <h2 className="neon-price mt-3 mb-3">
            $
            {Number(coin.current_price).toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </h2>

          <div className="text-white-50 small mb-3">
            High: <strong className="text-info">${coin.high_24h}</strong> | Low:{" "}
            <strong className="text-warning">${coin.low_24h}</strong>
          </div>

          <div className="text-center">
            <span
              className="neon-change fw-bold"
              style={{ color: isPositive ? "#00ff88" : "#ff3366" }}
            >
              {isPositive ? "Up" : "Down"} {Math.abs(change).toFixed(2)}%
            </span>
          </div>
        </div>

        <div
          className="glow-bar position-absolute bottom-0 start-0 w-100"
          style={{ background: isPositive ? "#00f260" : "#ff0844" }}
        />
      </div>
    </Link>
  );
}
