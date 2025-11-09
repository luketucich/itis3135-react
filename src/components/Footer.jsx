function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-label">Quick Links</span>
        <nav className="footer-links">
          <a
            target="_blank"
            href="https://github.com/luketucich/"
            className="button-sm"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            target="_blank"
            href="https://www.linkedin.com/in/luketucich/"
            className="button-sm"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            target="_blank"
            href="https://luketucich.github.io/"
            className="button-sm"
            rel="noopener noreferrer"
          >
            GitHub Site
          </a>
          <a
            target="_blank"
            href="https://webpages.charlotte.edu/ltucich/"
            className="button-sm"
            rel="noopener noreferrer"
          >
            CLT Site
          </a>
          <a
            target="_blank"
            href="https://www.freecodecamp.org/luketucich"
            className="button-sm"
            rel="noopener noreferrer"
          >
            FreeCodeCamp
          </a>
          <a
            target="_blank"
            href="https://www.codecademy.com/profiles/luketucich"
            className="button-sm"
            rel="noopener noreferrer"
          >
            Codecademy
          </a>
          <a
            href="https://luketucich.github.io/itis3135/index.html"
            className="button-sm"
          >
            ITIS3135
          </a>
        </nav>
        <p className="page-built-by">
          Page built by:{" "}
          <a
            href="https://luketucich.github.io/itis3135/lukesweb.dev/"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            Luke's Web Dev
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
