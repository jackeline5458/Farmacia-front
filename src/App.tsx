import { Routes, Route } from "react-router-dom";

import NavBar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

import Home from "./pages/home/Home";
import Categoria from "./pages/categoria/Categoria";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<Categoria />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;