import { Routes, Route } from "react-router-dom";
import styles from "./styles/App.module.css";
import Main from "./pages/Main";
import Profile from "./pages/Profile";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Achievements from "./pages/Achievements";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Main>
            <Profile />
          </Main>
        }
      />
      <Route
        path="/education"
        element={
          <Main>
            <Education />
          </Main>
        }
      />
      <Route
        path="/experience"
        element={
          <Main>
            <Experience />
          </Main>
        }
      />
      <Route
        path="/projects"
        element={
          <Main>
            <Projects />
          </Main>
        }
      />
      <Route
        path="/skills"
        element={
          <Main>
            <Skills />
          </Main>
        }
      />
      <Route
        path="/achievements"
        element={
          <Main>
            <Achievements />
          </Main>
        }
      />
    </Routes>
  );
}

export default App;
