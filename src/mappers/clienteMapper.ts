// (traduções / ponte) Converte Domain ↔ DTO
import Cliente from "../domain/Cliente";
import { ClienteDTO } from "../dto/ClienteDTO";

/*
export class ClienteMapper {
  static toDTO(cliente: Cliente): ClienteDTO {}
  static toDomain(dto: ClienteDTO): Cliente {}
}
*/

export function clienteToDTO(cliente: Cliente): ClienteDTO {
  return {
    id: cliente.getId(),
    nome: cliente.getNome(),
    idade: cliente.getIdade(),
  };
}

export function dtoToCliente(dto: ClienteDTO): Cliente {
  return new Cliente(dto.nome, dto.idade, dto.id);
}
