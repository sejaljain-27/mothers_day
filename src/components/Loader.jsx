export function Loader({ visible }) {
  return (
    <div
      className={`loader ${visible ? "" : "loader--hidden"}`}
      aria-hidden={!visible}
      role="status"
      aria-live="polite"
    >
      <div className="loader__inner">
        <div className="loader__heart">
          <i className="fa-solid fa-heart" />
        </div>
        <p className="loader__text">
          Preparing something special<span className="loader__dots">...</span>
        </p>
        <div className="loader__bar">
          <span className="loader__bar-fill" />
        </div>
      </div>
    </div>
  );
}
