export default function Footer() {
  return (
    <footer
      style={{
        background: "black",
        padding: "40px 20px",
        textAlign: "center",
        borderTop: "1px solid #222",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          alignItems: "center",
        }}
      >
        {/* Twitter */}
        <a
          href="https://twitter.com/InSpiritMode"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon"
        >
          <img
            src="/images/twitter.png"
            alt="Twitter"
            style={{ width: "28px" }}
          />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/inspiritmode/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon"
        >
          <img
            src="/images/instagram.png"
            alt="Instagram"
            style={{ width: "28px" }}
          />
        </a>

        {/* BookMyShow */}
        <a
          href="https://in.bookmyshow.com/movies/spirit/ET00452121"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon"
        >
          <img
            src="/images/ticket.png"
            alt="BookMyShow"
            style={{ width: "32px" }}
          />
        </a>
      </div>

      {/* Fan-made disclaimer */}
      <p
        style={{
          color: "#888",
          fontSize: "13px",
          marginTop: "20px",
          letterSpacing: "1px",
        }}
      >
        This is a purely fan made edit website
      </p>

      {/* Clickable Twitter ID */}
      <p style={{ marginTop: "6px" }}>
        <a
          href="https://x.com/Pranay___Varma"
          target="_blank"
          rel="noopener noreferrer"
          className="twitter-link"
        >
          Follow: @Pranay___Varma
        </a>
      </p>

      {/* Copyright */}
      <p
        style={{
          color: "#666",
          fontSize: "12px",
          marginTop: "8px",
          letterSpacing: "1px",
        }}
      >
        © 2027 Spirit Movie. All Rights Reserved.
      </p>

      {/* Hover effects */}
      <style jsx>{`
        .footer-icon img {
          transition: 0.3s;
          opacity: 0.85;
          filter: grayscale(100%) brightness(180%);
        }

        .footer-icon:hover img {
          transform: scale(1.2);
          opacity: 1;
          filter: drop-shadow(0 0 10px red);
        }

        .twitter-link {
          color: #999;
          text-decoration: none;
          font-size: 13px;
          letter-spacing: 1px;
          transition: 0.3s;
        }

        .twitter-link:hover {
          color: red;
          text-shadow: 0 0 8px rgba(255, 0, 0, 0.7);
        }
      `}</style>
    </footer>
  );
}
