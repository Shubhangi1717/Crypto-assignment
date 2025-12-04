export default function LoadingSpinner() {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center py-5"
      style={{ minHeight: "60vh" }}
    >
      <div className="cyber-spinner">
        <div className="orbit orbit-1"></div>
        <div className="orbit orbit-2"></div>
        <div className="orbit orbit-3"></div>
        <div className="core"></div>
      </div>

      <div className="mt-5 text-center">
        <h2 className="cyber-text neon-title" style={{ fontSize: "2.8rem" }}>
          LOADING CRYPTO DATA
        </h2>
      </div>
    </div>
  );
}
