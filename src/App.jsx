import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Navbar from "./Component/navbar.jsx";
import Home from "./Component/Home";
import Buy from "./Component/Buy";
import Rent from "./Component/Rent";
import Commercial from "./Component/Commercial";
import Contact from "./Component/Contact";
import Login from "./Component/login";
import Footer from "./Component/Footer";
import Whatsappbutton from "./Component/Whatsappbutton";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buy" element={<Buy />} />
            <Route path="/rent" element={<Rent />} />
            <Route path="/commercial" element={<Commercial />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        {/* Floating WhatsApp Button */}
        <Whatsappbutton />

        <Footer />

      </div>
    </Router>
  );
}

export default App;