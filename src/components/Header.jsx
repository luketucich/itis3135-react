function Header({ currentPage, setCurrentPage }) {
  return (
    <>
      {/* Header */}
      <header className="nav-container">
        <div className="nav-inner">
          <h1 className="brand">Luke Tucich | ITIS-3135</h1>
          <nav className="nav-bar">
            <ul>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage("home");
                  }}
                  className={currentPage === "home" ? "active" : ""}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage("introduction");
                  }}
                  className={currentPage === "introduction" ? "active" : ""}
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage("contract");
                  }}
                  className={currentPage === "contract" ? "active" : ""}
                >
                  Contract
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage("student-introductions");
                  }}
                  className={currentPage === "student-introductions" ? "active" : ""}
                >
                  Student Introductions
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Secondary Navigation */}
      <nav className="secondary-nav">
        <div className="secondary-nav-inner">
          <ul>
            <li>
              <a
                href="https://luketucich.github.io/itis3135/lukesweb.dev/index.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Luke's Web Dev
              </a>
            </li>
            <li>
              <a
                href="https://luketucich.github.io/itis3135/lukesweb.dev/loyaltamarin.shop/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Loyal Tamarin
              </a>
            </li>
            <li>
              <a
                href="https://luketucich.github.io/itis3135/stuff/MY%20PAGE%20%26%20FILE.htm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Crappy Webpage
              </a>
            </li>
            <li>
              <a
                href="https://luketucich.github.io/itis3135/hobby/index.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hobby
              </a>
            </li>
            <li>
              <a
                href="https://luketucich.github.io/itis3135/sewing-club/index.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                UNCG Sewing Club
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Header;
