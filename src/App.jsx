
import { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Home from "./components/Home";
import "./App.css";
import Charts from "./components/Charts"; 
import GetApi from "./components/GetApi";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Router>
      <div className="appcontainer">
        {/* Navbar */}
        <header className="navbar">
          <span
            className="togglebtn"
            onClick={() => setIsOpen(!isOpen)}
            style={{ cursor: "pointer", fontSize: "24px" }}
          >
            ☰
          </span>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
     <Link to="/charts">Charts</Link>
   
          </div>
        </header>

        {/* Grid Section */}
        <div className="grid1">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <span>Box 4</span>
          <span>Box 5</span>
          <span>Box 6</span>
        </div>

        {/* Sidebar + Main Content */}
        <div className="content-wrapper">
          <aside className={`sidebar ${isOpen ? "open" : ""}`}>
            <nav className="sidebar-nav">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/charts">charts</Link>
               <Link to="/getapi">GetApi</Link>
               <Link to="/covid19">covid19</Link>

            </nav>
          </aside>

          <main className="maincontent">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
                <Route path="/charts" element={<Charts />} /> 
                <Route path="/getapi" element ={<GetApi/>}/>
                  <Route path="/covid19" element ={<Covid19/>}/>
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
