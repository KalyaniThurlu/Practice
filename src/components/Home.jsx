
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          
          <Link to="/about">About</Link> 
          <Link to="/contact">Contact</Link>
        </nav>

        <Routes>
          
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
