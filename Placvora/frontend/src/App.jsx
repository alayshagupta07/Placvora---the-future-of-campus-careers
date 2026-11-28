
import LandingPage from "./pages/LandingPage";
import StudentDashboard from "./pages/StudentDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import TPODashboard from "./pages/TPODashboard";
import StudentAuth from "./pages/StudentAuth";
import RecruiterAuth from "./pages/RecruiterAuth";
import TPOAuth from "./pages/TPOAuth";

export default function App() {
  const path = window.location.pathname;

  const tpoToken = localStorage.getItem("placvoraTpoToken");

  switch (path) {
    case "/student-auth":
      return <StudentAuth />;

    case "/student":
      return <StudentDashboard />;

    case "/recruiter-auth":
      return <RecruiterAuth />;

    case "/recruiter":
      return <RecruiterDashboard />;

    case "/tpo-auth":
      return <TPOAuth />;

    case "/tpo":
      if (!tpoToken) {
        window.location.replace("/tpo-auth");
        return null;
      }
      return <TPODashboard />;

    case "/":
    default:
      return <LandingPage />;
  }
}
