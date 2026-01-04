// tenho que corrigir o index do id na tabela

"use client";

import { ClienteDTO } from "../dto/ClienteDTO";
import { IconeEdicao, IconeLixo } from "./Icones";

interface TabelaProps {
  clientes: ClienteDTO[];
  clienteSelecionado?: (cliente: ClienteDTO) => void;
  clienteExcluido?: (cliente: ClienteDTO) => void;
}

export default function Tabela({
  clientes,
  clienteSelecionado,
  clienteExcluido,
}: TabelaProps) {
  const exibeAcoes = clienteSelecionado || clienteExcluido;
  console.log("CLIENTES NA TABELA:", clientes);

  return (
    <table className="w-full rounded-xl overflow-hidden">
      <thead className="bg-blue-600 text-gray-100">
        <tr>
          <th className="text-left p-4">ID</th>
          <th className="text-left p-4">Nome</th>
          <th className="text-left p-4">Idade</th>
          {exibeAcoes && <th className="text-left p-4">Ações</th>}
        </tr>
      </thead>

      <tbody>
        {clientes.length === 0 ? (
          <tr>
            <td colSpan={4} className="text-center p-4 text-gray-500">
              Nenhum cliente cadastrado.
            </td>
          </tr>
        ) : (
          clientes.map((cliente, i) => (
            <tr
              key={cliente.id}
              className={i % 2 === 0 ? "bg-gray-200" : "bg-gray-100"}
            >
              <td className="text-left p-4">{clientes.indexOf(cliente) + 1}</td>
              <td className="text-left p-4">{cliente.nome}</td>
              <td className="text-left p-4">{cliente.idade}</td>

              {exibeAcoes && (
                <td className="flex justify-center">
                  {clienteSelecionado && (
                    <button
                      onClick={() => clienteSelecionado(cliente)}
                      className="text-green-600 p-2 m-1 hover:bg-gray-300 rounded-full"
                    >
                      {IconeEdicao}
                    </button>
                  )}
                  {clienteExcluido && (
                    <button
                      onClick={() => clienteExcluido(cliente)}
                      className="text-red-600 p-2 m-1 hover:bg-gray-300 rounded-full"
                    >
                      {IconeLixo}
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
