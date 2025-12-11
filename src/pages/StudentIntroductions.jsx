import { useEffect, useState } from "react";
import studentsData from "../assets/data/students.json";

function StudentIntroductions() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState("all"); // "all" or "single"
  const [searchTerm, setSearchTerm] = useState("");

  // Field visibility filters
  const [visibleFields, setVisibleFields] = useState({
    name: true,
    mascot: true,
    image: true,
    personalStatement: true,
    backgrounds: true,
    classes: true,
    extraInfo: true,
    computerFunFact: true,
    quote: true,
    links: true,
  });

  const toggleField = (field) => {
    setVisibleFields((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  useEffect(() => {
    setStudents(studentsData);
    setFilteredStudents(studentsData);
  }, []);

  useEffect(() => {
    if (searchTerm === "") {
      setFilteredStudents(students);
    } else {
      const filtered = students.filter((student) => {
        const fullName =
          `${student.name.first} ${student.name.last}`.toLowerCase();
        const mascot = student.mascot.toLowerCase();
        const search = searchTerm.toLowerCase();
        return fullName.includes(search) || mascot.includes(search);
      });
      setFilteredStudents(filtered);
      setCurrentIndex(0);
    }
  }, [searchTerm, students]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredStudents.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredStudents.length - 1 : prev - 1
    );
  };

  const StudentCard = ({ student }) => (
    <div className="student-card">
      <div className="student-header">
        {visibleFields.name && (
          <h3>
            {student.name.first} {student.name.last}
          </h3>
        )}
        {visibleFields.mascot && <p className="mascot">{student.mascot}</p>}
      </div>

      <div className="student-info">
        {visibleFields.image && student.media && student.media.hasImage && (
          <div className="info-section">
            <img
              src={student.media.src}
              alt={student.media.caption || "Student photo"}
              className="student-image"
            />
          </div>
        )}

        {visibleFields.personalStatement && student.personalStatement && (
          <div className="info-section">
            <h4>Personal Statement</h4>
            <p>{student.personalStatement}</p>
          </div>
        )}

        {visibleFields.backgrounds && (
          <>
            <div className="info-section">
              <h4>Personal Background</h4>
              <p>{student.backgrounds.personal}</p>
            </div>

            <div className="info-section">
              <h4>Professional Background</h4>
              <p>{student.backgrounds.professional}</p>
            </div>

            <div className="info-section">
              <h4>Academic Background</h4>
              <p>{student.backgrounds.academic}</p>
            </div>

            <div className="info-section">
              <h4>Subject Experience</h4>
              <p>{student.backgrounds.subject}</p>
            </div>
          </>
        )}

        {visibleFields.computerFunFact && (
          <>
            <div className="info-section">
              <h4>Platform</h4>
              <p>
                {student.platform.device} - {student.platform.os}
              </p>
            </div>

            {student.funFact && (
              <div className="info-section">
                <h4>Fun Fact</h4>
                <p>{student.funFact}</p>
              </div>
            )}
          </>
        )}

        {visibleFields.quote && student.quote && student.quote.text && (
          <div className="info-section">
            <h4>Favorite Quote</h4>
            <blockquote className="student-quote">
              <p>{student.quote.text}</p>
              {student.quote.author && <cite>— {student.quote.author}</cite>}
            </blockquote>
          </div>
        )}

        {visibleFields.extraInfo && student.additional && (
          <div className="info-section">
            <h4>Additional Info</h4>
            <p>{student.additional}</p>
          </div>
        )}

        {visibleFields.classes && student.courses && student.courses.length > 0 && (
          <div className="info-section">
            <h4>Courses</h4>
            <ul className="courses-list">
              {student.courses.map((course, idx) => (
                <li key={idx}>
                  <strong>
                    {course.dept} {course.num}
                  </strong>
                  : {course.name}
                  <br />
                  <em>{course.reason}</em>
                </li>
              ))}
            </ul>
          </div>
        )}

        {visibleFields.links && student.links && (
          <div className="info-section">
            <h4>Links</h4>
            <ul className="links-list">
              {student.links.charlotte && (
                <li>
                  <a href={student.links.charlotte} target="_blank" rel="noopener noreferrer">
                    CLT Web Page
                  </a>
                </li>
              )}
              {student.links.github && (
                <li>
                  <a href={student.links.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
              )}
              {student.links.githubio && (
                <li>
                  <a href={student.links.githubio} target="_blank" rel="noopener noreferrer">
                    GitHub.io
                  </a>
                </li>
              )}
              {student.links.freecodecamp && (
                <li>
                  <a href={student.links.freecodecamp} target="_blank" rel="noopener noreferrer">
                    freeCodeCamp
                  </a>
                </li>
              )}
              {student.links.codecademy && (
                <li>
                  <a href={student.links.codecademy} target="_blank" rel="noopener noreferrer">
                    Codecademy
                  </a>
                </li>
              )}
              {student.links.linkedin && (
                <li>
                  <a href={student.links.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="introductions-page">
      <h2>Student Introductions</h2>

      <div className="controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by name or mascot..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="view-controls">
          <button
            onClick={() => setViewMode("all")}
            className={viewMode === "all" ? "active" : ""}
          >
            Show All ({filteredStudents.length})
          </button>
          <button
            onClick={() => setViewMode("single")}
            className={viewMode === "single" ? "active" : ""}
          >
            Show One
          </button>
        </div>

        {viewMode === "single" && filteredStudents.length > 0 && (
          <div className="navigation-controls">
            <button onClick={handlePrevious}>&larr; Previous</button>
            <span className="counter">
              {currentIndex + 1} / {filteredStudents.length}
            </span>
            <button onClick={handleNext}>Next &rarr;</button>
          </div>
        )}
      </div>

      <div className="filters-section">
        <h3>Show/Hide Fields</h3>
        <div className="filters-grid">
          <label>
            <input
              type="checkbox"
              checked={visibleFields.name}
              onChange={() => toggleField("name")}
            />
            Name
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.mascot}
              onChange={() => toggleField("mascot")}
            />
            Mascot
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.image}
              onChange={() => toggleField("image")}
            />
            Image
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.personalStatement}
              onChange={() => toggleField("personalStatement")}
            />
            Personal Statement
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.backgrounds}
              onChange={() => toggleField("backgrounds")}
            />
            Backgrounds
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.classes}
              onChange={() => toggleField("classes")}
            />
            Classes
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.extraInfo}
              onChange={() => toggleField("extraInfo")}
            />
            Extra Information
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.computerFunFact}
              onChange={() => toggleField("computerFunFact")}
            />
            Computer, Fun Fact, etc.
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.quote}
              onChange={() => toggleField("quote")}
            />
            Quote
          </label>
          <label>
            <input
              type="checkbox"
              checked={visibleFields.links}
              onChange={() => toggleField("links")}
            />
            Links (CLT Web, GitHub, etc.)
          </label>
        </div>
      </div>

      <div className="students-container">
        {filteredStudents.length === 0 ? (
          <p className="no-results">No students found matching your search.</p>
        ) : viewMode === "all" ? (
          filteredStudents.map((student, index) => (
            <StudentCard key={student.prefix || index} student={student} />
          ))
        ) : (
          <StudentCard student={filteredStudents[currentIndex]} />
        )}
      </div>
    </div>
  );
}

export default StudentIntroductions;
