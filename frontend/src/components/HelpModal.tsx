interface HelpModalProps {
  onClose: () => void;
}

export function HelpModal({ onClose }: HelpModalProps) {
  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="About Weather Dashboard" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close help" data-testid="modal-close">
          &#x2715;
        </button>

        <div className="modal-header">
          <span className="modal-icon">&#127748;</span>
          <h2 className="modal-title">Weather Dashboard</h2>
          <p className="modal-subtitle">Live weather, anywhere in the world</p>
        </div>

        <div className="modal-body">
          <section className="modal-section">
            <h3>What does it do?</h3>
            <p>
              Search for any city, town, or location to instantly see current weather conditions —
              temperature, humidity, wind, UV index, visibility, and more. The background theme
              adapts to match the weather (sunny, cloudy, rainy, snowy, night, and more).
            </p>
          </section>

          <section className="modal-section">
            <h3>How to use</h3>
            <ul>
              <li><strong>Search</strong> — type a city name and press Search or Enter</li>
              <li><strong>&#128205; Location button</strong> — tap to load weather for your current location</li>
            </ul>
          </section>

          <section className="modal-section">
            <h3>Weather data</h3>
            <div className="modal-fields">
              <span>&#127777; Temperature &amp; feels-like</span>
              <span>&#128167; Humidity</span>
              <span>&#128168; Wind speed &amp; direction</span>
              <span>&#128065; Visibility</span>
              <span>&#9728; UV index</span>
              <span>&#9729; Cloud cover</span>
              <span>&#8597; Pressure</span>
            </div>
          </section>

          <section className="modal-section modal-section--footer">
            <p>Powered by <strong>Weatherstack API</strong> &middot; Built with React &amp; Node.js</p>
          </section>
        </div>
      </div>
    </div>
  );
}
