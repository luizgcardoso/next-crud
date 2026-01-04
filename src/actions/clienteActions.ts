// trabalho de servidor / backend / ações

import repo from "../repositories/ClienteRepository";
import { ClienteDTO } from "../dto/ClienteDTO";

export async function listarClientes(): Promise<ClienteDTO[]> {
  return await repo.listar();
}

export async function excluirCliente(id: string) {
  return await repo.excluir(id);
}

export async function salvarCliente(dto: ClienteDTO) {
  return await repo.salvar(dto);
}
