import FormCategoria from "./FormCategoria";
import ListarCategoria from "./ListarCategoria";

function Categoria() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-cyan-700 mb-6">
        Gerenciar Categorias
      </h1>

      <FormCategoria />

      <ListarCategoria />
    </div>
  );
}

export default Categoria;