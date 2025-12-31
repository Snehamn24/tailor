import React from "react";
import { Route,Routes,useLocation } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar.jsx";
import Home from "./Components/Home/Home.jsx";
import About from "./Components/About/About.jsx";
import Services from "./Components/Services/Services.jsx";
import Gallery from "./Components/Gallery/Gallery.jsx";
import Contact from "./Components/Contact/Contact.jsx";
import Login from "./Components/Login/Login.jsx";
import Dashboard from "./Components/Dashboard/Dashboard.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";

 

  function App() {
    const location=useLocation();
    const isDashboard=location.pathname==="/Dashboard";

    return(
      <>
      {!isDashboard && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        </Routes>

        {/* Other components and routes can be added here */}

        
        {location.pathname==="/" && (
          <>
        <About />
        <Services />
        <Gallery />
        <Contact />
        </>
    )}
      </>
    );
   
  }
  
  export default App;