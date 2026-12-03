import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Hero from "./Components/Hero";
import Members from "./Pages/Members";
import Explore from "./Pages/Explore";

import Login from "./Pages/Login";
import Register from "./Pages/Register";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Explore />
        <Members />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
