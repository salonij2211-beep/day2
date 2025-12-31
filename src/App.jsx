import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { Route, Routes, useLocation } from "react-router-dom";
import CustomizeProduct from "./pages/CustomizeProduct";

function App() {
  const location = useLocation();

  // List of routes where Navbar and Hero should NOT show
  const hideHeaderRoutes = ["/CustomizeProducte"];

  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <div>
      {!shouldHideHeader && (
        <>
          <Navbar />
          <Hero />
        </>
      )}

      <Routes>
        <Route path="/CustomizeProducte" element={<CustomizeProduct />} />
        {/* Add other routes here */}
      </Routes>
    </div>
  );
}

export default App;
