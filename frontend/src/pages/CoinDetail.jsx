import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import { fetchCoinDetail } from "../api/api";

export default function CoinDetail() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);

  useEffect(() => {
    fetchCoinDetail(id)
      .then(setCoin)
      .catch(() => setCoin(null));
  }, [id]);

  if (!coin) return <LoadingSpinner />;

  const formatChange = (value) => {
    const num = parseFloat(value) || 0;
    const positive = num >= 0;
    return { value: `${positive ? "+" : ""}${num.toFixed(2)}%`, positive };
  };

  return (
    <div className="container-fluid py-5 px-3">
      <div
        className="mx-auto rounded-4 overflow-hidden shadow-2xl position-relative"
        style={{
          maxWidth: "1300px",
          background: "rgba(15, 12, 41, 0.85)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(0, 255, 255, 0.4)",
          boxShadow:
            "0 25px 100px rgba(0, 0, 0, 0.9), 0 0 80px rgba(0, 255, 255, 0.3)",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-2"
          style={{
            background: "linear-gradient(90deg, #00ffff, #8a2be2, #ff00ff)",
            boxShadow: "0 0 40px #00ffff",
          }}
        />

        <div className="p-5 p-lg-6">
          <div className="mb-5">
            <Link
              to="/"
              className="btn btn-outline-cyan btn-lg rounded-pill px-5 py-3 d-inline-flex align-items-center gap-3 shadow-lg hover-lift"
            >
              Back to Dashboard
            </Link>
          </div>

          <div className="text-center mb-5">
            <h1 className="display-1 fw-bold mb-3">
              <span className="neon-title" style={{ fontSize: "6rem" }}>
                {coin.name}
              </span>
              <span className="text-cyan ms-4 fs-1 opacity-80">
                ({coin.symbol.toUpperCase()})
              </span>
            </h1>

            <div
              className="neon-price display-1 fw-bold mt-4"
              style={{ fontSize: "5.5rem" }}
            >
              $
              {Number(coin.current_price).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 8,
              })}
            </div>
          </div>

          {coin.description && coin.description.trim() && (
            <div
              className="bg-black bg-opacity-60 p-5 rounded-4 mb-5 border border-cyan"
              style={{
                maxHeight: "420px",
                overflowY: "auto",
                boxShadow: "inset 0 0 40px rgba(0, 255, 255, 0.1)",
              }}
            >
              <div
                className="text-white opacity-90 lh-lg"
                dangerouslySetInnerHTML={{ __html: coin.description }}
              />
            </div>
          )}

          <div className="row g-4 g-xl-5">
            <div className="col-12 col-md-6 col-lg-3">
              <div className="bg-gradient-cyan text-white text-center p-4 rounded-4 hover-lift border border-cyan shadow-lg">
                <div className="small text-uppercase fw-bold opacity-80">
                  24h High
                </div>
                <div className="fs-3 fw-bold mt-2">
                  ${Number(coin.high_24h).toFixed(4)}
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <div className="bg-gradient-purple text-white text-center p-4 rounded-4 hover-lift border border-purple shadow-lg">
                <div className="small text-uppercase fw-bold opacity-80">
                  24h Low
                </div>
                <div className="fs-3 fw-bold mt-2">
                  ${Number(coin.low_24h).toFixed(4)}
                </div>
              </div>
            </div>

            {["24h", "7d", "30d", "1y"].map((period) => {
              const key =
                period === "24h"
                  ? "price_change_24h"
                  : period === "7d"
                  ? "price_change_7d"
                  : period === "30d"
                  ? "price_change_30d"
                  : "price_change_1y";
              const change = formatChange(coin[key]);
              return (
                <div key={period} className="col-12 col-md-6 col-lg-3">
                  <div
                    className={`text-center p-4 rounded-4 hover-lift shadow-lg border
                    ${
                      change.positive
                        ? "bg-gradient-success border-success"
                        : "bg-gradient-danger border-danger"
                    }`}
                  >
                    <div className="small text-uppercase fw-bold text-white opacity-80">
                      {period === "1y" ? "1 Year" : `${period} Change`}
                    </div>
                    <div
                      className={`fs-3 fw-bold mt-2 ${
                        change.positive ? "text-success" : "text-danger"
                      }`}
                    >
                      {change.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
