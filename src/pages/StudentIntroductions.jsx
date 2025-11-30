import { useEffect, useState } from "react";
import studentsData from "../assets/data/students.json";

function StudentIntroductions() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState("all"); // "all" or "single"
  const [searchTerm, setSearchTerm] = useState("");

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
        <h3>
          {student.name.first} {student.name.last}
        </h3>
        <p className="mascot">{student.mascot}</p>
      </div>

      <div className="student-info">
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

        <div className="info-section">
          <h4>Platform</h4>
          <p>
            {student.platform.device} - {student.platform.os}
          </p>
        </div>

        {student.personalStatement && (
          <div className="info-section">
            <h4>Personal Statement</h4>
            <p>{student.personalStatement}</p>
          </div>
        )}

        {student.quote && student.quote.text && (
          <div className="info-section">
            <h4>Favorite Quote</h4>
            <blockquote className="student-quote">
              <p>{student.quote.text}</p>
              {student.quote.author && <cite>— {student.quote.author}</cite>}
            </blockquote>
          </div>
        )}

        {student.funFact && (
          <div className="info-section">
            <h4>Fun Fact</h4>
            <p>{student.funFact}</p>
          </div>
        )}

        {student.additional && (
          <div className="info-section">
            <h4>Additional Info</h4>
            <p>{student.additional}</p>
          </div>
        )}

        {student.courses && student.courses.length > 0 && (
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
