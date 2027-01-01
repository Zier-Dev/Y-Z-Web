import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Main from "./pages/Main";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
// import Systems from "./pages/Systems";
import Pricing from "./pages/Pricing";

import "./App.css";

function Home() {
  return (
    <>
      <Main />
      <Services />
      <About />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
      {/*  <Route path="/systems" element={<Systems />} /> */}
        <Route path="/pricing" element={<Pricing />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;