import { useState, useEffect } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import { fetchCoins } from "../api/api";
import CoinCard from "../components/CoinCard";

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchCoins(page)
      .then((response) => {
        const coinData = response?.data || response || [];
        setCoins(Array.isArray(coinData) ? coinData : []);
        setHasMore(coinData.length === 50);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setCoins([]);
        setHasMore(false);
      })
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div className="container-fluid py-5 px-3">
      <div
        className="mx-auto rounded-4 p-5 shadow-lg"
        style={{
          maxWidth: "1400px",
          background: "rgba(15, 12, 41, 0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(138, 43, 226, 0.4)",
        }}
      >
        <h1 className="text-center neon-title mb-5">Top Cryptocurrencies</h1>

        {loading ? (
          <div className="text-center py-5">
            <LoadingSpinner />
          </div>
        ) : coins.length === 0 ? (
          <div className="text-center py-5">
            <h3 className="text-danger">
              Failed to load coins. Please try again later.
            </h3>
          </div>
        ) : (
          <>
            <div className="row g-5 justify-content-center">
              {coins.slice(0, 50).map((coin, index) => (
                <div key={coin.id} className="col-12 col-md-6 col-lg-4">
                  <CoinCard coin={coin} rank={index + 1 + (page - 1) * 50} />
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-center mt-5 pt-4">
              <nav aria-label="Crypto coins pagination">
                <ul className="pagination pagination-lg pagination-glow gap-3">
                  <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                    <button
                      className="page-link pagination-btn"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                    >
                      Previous
                    </button>
                  </li>

                  <li className="page-item">
                    <span className="page-link pagination-current">
                      Page {page}
                    </span>
                  </li>

                  <li className={`page-item ${!hasMore ? "disabled" : ""}`}>
                    <button
                      className="page-link pagination-btn"
                      onClick={() => setPage((p) => p + 1)}
                      disabled={!hasMore}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
