import { useEffect, useState } from "react";
import type { Categoria } from "../../models/Categoria";
import { buscarCategorias } from "../../services/CategoriaService";
import DeletarCategoria from "./DeletarCategoria";


interface ListarCategoriaProps {
  atualizar: boolean;
}


function ListarCategoria({ atualizar }: ListarCategoriaProps) {

  const [categorias, setCategorias] = useState<Categoria[]>([]);


  async function carregarCategorias() {

    try {

      const resposta = await buscarCategorias();

      setCategorias(resposta);

    } catch (error) {

      console.log("Erro ao carregar categorias:", error);

    }
  }


  useEffect(() => {

    carregarCategorias();

  }, [atualizar]);



  return (

    <div className="mt-8">

      <h2 className="text-2xl font-bold text-cyan-700 mb-4">
        Lista de Categorias
      </h2>


      {categorias.length === 0 ? (

        <p className="text-gray-600">
          Nenhuma categoria cadastrada.
        </p>

      ) : (


        <div className="grid gap-4">


          {categorias.map((categoria) => (

            <div
              key={categoria.id}
              className="border rounded-lg p-4 shadow"
            >

              <h3 className="text-xl font-bold">
                {categoria.nome}
              </h3>


              <p className="text-gray-600">
                {categoria.descricao}
              </p>


              <div className="mt-3">

                <DeletarCategoria
                  id={categoria.id}
                  atualizarLista={carregarCategorias}
                />

              </div>


            </div>

          ))}


        </div>

      )}

    </div>

  );

}


export default ListarCategoria;