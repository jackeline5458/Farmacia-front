import { useState } from "react";
import type { Categoria } from "../../models/Categoria";
import { cadastrarCategoria } from "../../services/CategoriaService";

function FormCategoria() {
  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    nome: "",
    descricao: "",
  });

  function atualizarEstado(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  }

  async function cadastrar(e: React.FormEvent) {
    e.preventDefault();

    try {
      await cadastrarCategoria(categoria);

      alert("Categoria cadastrada com sucesso!");

      setCategoria({
        id: 0,
        nome: "",
        descricao: "",
      });
    } catch (error) {
      console.log("Erro ao cadastrar categoria:", error);
    }
  }

  return (
    <form
      onSubmit={cadastrar}
      className="border rounded-lg p-6 shadow"
    >
      <h2 className="text-2xl font-bold text-cyan-700 mb-4">
        Cadastrar Categoria
      </h2>

      <input
        className="border p-2 w-full mb-3 rounded"
        type="text"
        name="nome"
        placeholder="Nome da categoria"
        value={categoria.nome}
        onChange={atualizarEstado}
      />

      <input
        className="border p-2 w-full mb-3 rounded"
        type="text"
        name="descricao"
        placeholder="Descrição"
        value={categoria.descricao}
        onChange={atualizarEstado}
      />

      <button
        className="bg-cyan-700 text-white px-4 py-2 rounded"
        type="submit"
      >
        Cadastrar
      </button>
    </form>
  );
}

export default FormCategoria;