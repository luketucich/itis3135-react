import retroLuke from "../assets/images/retro-luke.png";

function Home() {
  return (
    <main className="page-centered">
      <section>
        <h2 className="text-lg title">Coursework</h2>
        <p className="tagline">Front-End Web Development Coursework</p>

        <hr className="divider-short" />

        <figure>
          <img
            className="img-lg"
            src={retroLuke}
            alt="a drawing of me programming at a desk"
          />
        </figure>

        <p className="paragraph centered">
          This is where you'll find all my assignments, projects, and coursework
          for ITIS-3135 (Front-End Web App Development). Feel free to explore
          the navigation above to learn more about me and view my class
          contract.
        </p>
        <p className="paragraph centered">
          Assignments and projects will be added here as the semester
          progresses.
        </p>

        <div className="projects-container">
          {/* Luke's Web Dev Card */}
          <div className="project-card card-blue">
            <h3>Luke's Web Dev</h3>
            <p>Landing page for my pretend web development business.</p>
            <a
              href="https://luketucich.github.io/itis3135/lukesweb.dev/index.html"
              className="button-nav button"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project →
            </a>
          </div>

          {/* Loyal Tamarin Card */}
          <div className="project-card card-green">
            <h3>Loyal Tamarin</h3>
            <p>Tropical healthy snack shop inspired by tamarin monkeys.</p>
            <a
              href="https://luketucich.github.io/itis3135/lukesweb.dev/loyaltamarin.shop/"
              className="button-nav button"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project →
            </a>
          </div>

          {/* Crappy Webpage Card */}
          <div className="project-card card-red">
            <h3>Crappy Webpage</h3>
            <p>
              My intentionally terrible webpage - a masterpiece of bad design.
            </p>
            <a
              href="https://luketucich.github.io/itis3135/stuff/MY%20PAGE%20%26%20FILE.htm"
              className="button-nav button"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project →
            </a>
          </div>
        </div>

        <hr className="divider" />

        <div
          style={{ marginTop: "var(--gap-lg)", marginBottom: "var(--gap-lg)" }}
        >
          <a
            href="https://luketucich.github.io/index.html"
            className="button-nav"
          >
            Back to Personal Homepage
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
