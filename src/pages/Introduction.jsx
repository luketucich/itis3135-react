import retroLukeAbout from "../assets/images/retro-luke-about-me.png";

function Introduction() {
  return (
    <main className="page-centered">
      <section>
        <h2 className="text-lg title">About</h2>
        <p className="tagline">
          Student Developer & Tech Enthusiast | Loyal Tamarin
        </p>

        <hr className="divider-short" />

        <figure>
          <img
            className="img-lg"
            src={retroLukeAbout}
            alt="a drawing of me waving next to a sign labeled about me"
          />
        </figure>
      </section>

      <hr className="divider" />

      {/* Personal background */}
      <section>
        <h3 className="text-md">Personal Background</h3>
        <p className="paragraph text-sm">
          I'm Luke, 20 years old, born in Asheboro, North Carolina. As a kid, I
          loved drawing, painting, playing with Legos, and experimenting with
          the computer. This mix of creativity and technology inspired me to
          pursue software engineering. I enjoy problem-solving and creating,
          which makes computer science feel natural and rewarding. Outside of
          programming, I enjoy cooking, weightlifting, playing chess, rock
          climbing, and biking.
        </p>
      </section>

      <hr className="divider" />

      {/* Professional background */}
      <section>
        <h3 className="text-md">Professional Background</h3>
        <p className="paragraph text-sm">
          I'm relatively new to tech, having only started programming in April
          2024. Since then, I've self-learned extensively, completing The Odin
          Project to catch up on modern web development and computer science
          fundamentals. I've gained experience in HTML, CSS, JavaScript, React,
          Node.js, Express, and PostgreSQL. After a long application process, I
          finally landed a Software Engineering internship at Walmart for Summer
          2026. Right now, I'm learning Go and Python to strengthen my backend
          skills.
        </p>
      </section>

      <hr className="divider" />

      {/* Academic background */}
      <section>
        <h3 className="text-md">Academic Background</h3>
        <p className="paragraph text-sm">
          I'm pursuing a B.S. in Computer Science with a concentration in
          Web/Mobile Development & Software Engineering. After high school, I
          attended Sandhills Community College and earned an Associate's in
          Science, focusing on math and science courses like calculus and
          chemistry. Along with AP credit, this saved me a year of school, but
          it also sped up my timeline, making the transition to UNC Charlotte a
          wake-up call to take my learning seriously. I'm currently classified
          as a senior by credits, with about three semesters left.
        </p>
      </section>

      <hr className="divider" />

      {/* Primary computer */}
      <section>
        <h3 className="text-md">Primary Computer</h3>
        <p className="paragraph text-sm">
          M4 MacBook Pro, typically working between my apartment, my
          girlfriend's house, and local coffee shops.
        </p>
      </section>

      <hr className="divider" />

      {/* Courses */}
      <section>
        <h3 className="text-md">Courses I'm Taking + Why</h3>
        <ul className="paragraph text-sm styled-list">
          <li>
            <strong>ITIS 3135</strong> - Front-End Web Application Development:
            Required course, but I'm also taking it to sharpen my frontend
            skills.
          </li>
          <li>
            <strong>STAT 2122</strong> - Intro to Probability & Statistics:
            Required course, also helps strengthen problem-solving and data
            reasoning.
          </li>
          <li>
            <strong>ITCS 2175</strong> - Logic and Algorithms: Required course,
            but I'm excited to build stronger problem-solving skills.
          </li>
          <li>
            <strong>ITCS 3155</strong> - Software Engineering: Required course,
            also diversifies my programming + engineering skillset.
          </li>
        </ul>
      </section>

      <hr className="divider" />

      {/* Fun facts */}
      <section>
        <h3 className="text-md">Some Things About Me</h3>
        <ul className="paragraph text-sm styled-list">
          <li>My favorite animal is a monkey.</li>
          <li>My favorite color is forest green.</li>
          <li>I'm 1600 rapid ELO in chess.</li>
          <li>
            Creator of{" "}
            <a
              href="https://deciphergame.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Decipher
            </a>
            , a daily trivia game.
          </li>
        </ul>
      </section>

      <hr className="divider" />

      {/* Quote */}
      <section>
        <h3 className="text-md">A Good Quote</h3>
        <blockquote className="paragraph text-md styled-quote">
          "Do everything by hand, even when using the computer."
          <br />
          <cite>– Hayao Miyazaki</cite>
        </blockquote>
      </section>
    </main>
  );
}

export default Introduction;
