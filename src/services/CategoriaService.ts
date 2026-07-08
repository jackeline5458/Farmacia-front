import axios from "axios";
import type { Categoria } from "../models/Categoria";

const api = axios.create({
  baseURL: "https://farmacia-jjxo.onrender.com",
});

export const buscarCategorias = async (): Promise<Categoria[]> => {
  const resposta = await api.get("/categorias");

  return resposta.data;
};

export const cadastrarCategoria = async (
  categoria: Categoria
): Promise<Categoria> => {
  const resposta = await api.post("/categorias", categoria);

  return resposta.data;
};

export const atualizarCategoria = async (
  categoria: Categoria
): Promise<Categoria> => {
  const resposta = await api.put("/categorias", categoria);

  return resposta.data;
};

export const deletarCategoria = async (
  id: number
): Promise<void> => {
  await api.delete(`/categorias/${id}`);
};