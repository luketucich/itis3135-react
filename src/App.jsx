import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Contract from "./pages/Contract";
import Home from "./pages/Home";
import Introduction from "./pages/Introduction";
import StudentIntroductions from "./pages/StudentIntroductions";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home />;
      case "introduction":
        return <Introduction />;
      case "contract":
        return <Contract />;
      case "student-introductions":
        return <StudentIntroductions />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
      <Footer />
    </>
  );
}

export default App;
