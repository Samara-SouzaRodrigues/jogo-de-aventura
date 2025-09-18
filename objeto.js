// Representa um objeto ou ferramenta
export class Objeto {
  #nome;       // ENCAPSULAMENTO
  #descricao;  // ENCAPSULAMENTO
  #interativo; // ENCAPSULAMENTO

  constructor(nome, descricao, interativo) {
    this.#nome = nome;
    this.#descricao = descricao;
    this.#interativo = interativo;
    this.energia = null; 
  }

  // GETTERS para acesso controlado 
  get nome() {
    return this.#nome;
  }

  get descricao() {
    return this.#descricao;
  }

  get interativo() {
    return this.#interativo;
  }

  usar() {
    console.log(`Você usou ${this.#nome}, mas nada aconteceu.`);
    return false;
  }

  descrever() {
    return `${this.nome}: ${this.descricao}`;
  }
}

