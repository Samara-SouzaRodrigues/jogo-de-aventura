// Representa uma sala do jogo
export class Sala {
  #nome;
  #descricao;
  #objetos;
  #saidas;

  constructor(nome, descricao) {
    this.#nome = nome;
    this.#descricao = descricao;
    this.#objetos = []; // objetos que estão na sala
    this.#saidas = {};  // conexões para outras salas
  }

  get nome() { 
    return this.#nome; 
  }

  get descricao() {
    return this.#descricao;
  }
  get objetos() {
    return [...this.#objetos]; 
  }

  get saidas() { 
    return {...this.#saidas}; 
  }
  
  set saidas(novasSaidas) {
    this.#saidas = {...novasSaidas};
  }

  adicionarObjeto(obj) {
    this.#objetos.push(obj);
  }

  removerObjeto(nome) {
    for (let i = 0; i < this.#objetos.length; i++) {
      if (this.#objetos[i].nome === nome) {
        return this.#objetos.splice(i, 1)[0]; // remove e retorna o objeto
      }
    }
    return null;
  }
}
