import { Routes, Route } from "react-router";
import './App.css';
import Navbar from './components/Navbar';
import Experience from './components/Experience';
import Notes from './components/Notes';
import Projects from './components/Projects';
import Research from './components/Research';
import Home from './components/Home';

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/research" element={<Research />} />
      </Routes>
    </div>
  );
}

export default App;
