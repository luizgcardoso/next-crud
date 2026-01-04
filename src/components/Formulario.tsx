"use client";

import { use, useEffect, useState } from "react";
import { ClienteDTO } from "../dto/ClienteDTO";
import FormItem from "./FormItem";
import Botao from "./Botao";
import { dtoToCliente } from "../mappers/clienteMapper";

interface FormularioProps {
  cliente: ClienteDTO;
  onSalvar?: (cliente: ClienteDTO) => void;
  cancelado?: () => void;
}

export default function Formulario({
  cliente,
  onSalvar,
  cancelado,
}: FormularioProps) {
  const id = cliente?.id;
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState(0);

  useEffect(() => {
    if (cliente) {
      setNome(cliente.nome);
      setIdade(cliente.idade);
    }
  }, [cliente]);

  function salvar() {
    const clienteDTO: ClienteDTO = {
      id: cliente?.id ?? "",
      nome,
      idade,
    };
    onSalvar(clienteDTO);
  }

  return (
    <div className="w-full  bg-blue-100 p-4 rounded-lg">
      {id ? <FormItem somenteLeitura texto="Código" valor={id} /> : false}
      <FormItem texto="Nome" tipo="text" valor={nome} valorAlterado={setNome} />
      <FormItem
        texto="Idade"
        tipo="number"
        valor={idade}
        valorAlterado={setIdade}
      />
      <div className="mt-7 flex justify-end">
        <Botao cor="green" className="mr-2" onClick={salvar}>
          {id ? "Alterar" : "Salvar"}
        </Botao>
        <Botao onClick={cancelado} cor="red">
          Cancelar
        </Botao>
      </div>
    </div>
  );
}
