"use client";

import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import Tabela from "../components/Tabela";
import {
  salvarCliente,
  listarClientes,
  excluirCliente,
} from "../actions/clienteActions";
import Botao from "../components/Botao";
import Formulario from "../components/Formulario";

interface ClienteDTO {
  id: string;
  // codigo: number;
  nome: string;
  idade: number;
}

export default function Home() {
  const [clientes, setClientes] = useState<ClienteDTO[]>([]);
  const [clienteAtual, setClienteAtual] = useState<ClienteDTO | null>(null);
  const [visivel, setVisivel] = useState<"tabela" | "form">("tabela");

  useEffect(() => {
    listarClientes().then(setClientes);
  }, []);

  async function salvar(cliente: ClienteDTO) {
    setVisivel("tabela");
    await salvarCliente(cliente);
    const listaAtualizada = await listarClientes();
    setClientes(listaAtualizada);
    setClienteAtual(null);
  }

  function cancelar() {
    setVisivel("tabela");
    setClienteAtual(null);
  }

  function SelecionarCliente(cliente: ClienteDTO) {
    // console.log("Selecionado:", cliente);
    setClienteAtual(cliente);
    setVisivel("form");
  }

  async function excluir(cliente: ClienteDTO) {
    setVisivel("tabela");
    await excluirCliente(cliente.id);
    const listaAtualizada = await listarClientes();
    setClientes(listaAtualizada);
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-blue-800 text-white">
      <Layout titulo="Cadastro de pessoas">
        {visivel === "tabela" ? (
          <>
            <div className="flex justify-end">
              <Botao
                onClick={() => setVisivel("form")}
                className="mb-4 px-4 py-2 "
              >
                Adicionar Cliente
              </Botao>
            </div>
            <Tabela
              clientes={clientes}
              clienteSelecionado={SelecionarCliente}
              clienteExcluido={excluir}
            />
          </>
        ) : (
          <Formulario
            cliente={clienteAtual}
            onSalvar={salvar}
            cancelado={cancelar}
          />
        )}
      </Layout>
    </div>
  );
}
