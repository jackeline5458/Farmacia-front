import { deletarCategoria } from "../../services/CategoriaService";

interface DeletarCategoriaProps {
  id: number;
  atualizarLista: () => void;
}

function DeletarCategoria({
  id,
  atualizarLista,
}: DeletarCategoriaProps) {
  
  async function deletar() {
    try {
      await deletarCategoria(id);

      alert("Categoria deletada com sucesso!");

      atualizarLista();

    } catch (error) {
      console.log("Erro ao deletar categoria:", error);
    }
  }

  return (
    <button
      onClick={deletar}
      className="bg-red-600 text-white px-3 py-1 rounded"
    >
      Deletar
    </button>
  );
}

export default DeletarCategoria;