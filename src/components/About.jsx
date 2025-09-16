import Contact from "../components/"
const About = () => {
  return (
    <div>
      <nav>
         <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </nav>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="./contact" element={<Contact/>} />
      </Routes>
    </div>
  );
};

export default About;