function Navbar() {
  return (
    <nav className="w-full bg-cyan-800 text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-4">
        <h1 className="text-2xl font-bold">
          Farmácia
        </h1>

        <div className="flex gap-6 text-lg">
          <span>Home</span>
          <span>Categorias</span>
          <span>Produtos</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;