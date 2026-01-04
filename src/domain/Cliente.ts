// regras de negócio / abstração

export default class Cliente {
  readonly #id: string;
  #nome: string;
  #idade: number;

  constructor(nome: string, idade: number, id: string) {
    if (!nome) throw new Error("Nome obrigatório");
    if (idade < 0) throw new Error("Idade inválida");
    this.#id = id;
    this.#nome = nome;
    this.#idade = idade;
  }

  getId() {
    return this.#id;
  }
  getNome() {
    return this.#nome;
  }
  getIdade() {
    return this.#idade;
  }

  alterarNome(novoNome: string) {
    if (!novoNome) throw new Error("Nome inválido");
    this.#nome = novoNome;
  }
  alterarIdade(novaIdade: number) {
    if (novaIdade < 0) throw new Error("Idade inválido");
    this.#idade = +novaIdade;
  }
}
