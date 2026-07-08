import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-cyan-800 text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-4">

        <Link 
          to="/" 
          className="text-2xl font-bold"
        >
          ✚ Farmácia
        </Link>

        <div className="flex gap-6 text-lg">
          <Link to="/">
            Home
          </Link>

          <Link to="/categorias">
            Categorias
          </Link>

          <Link to="/produtos">
            Produtos
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;