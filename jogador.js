import { ChaveDourada } from "./ferramenta.js";

// Representa o jogador
export class Jogador {
  #nome;           
  #local;          
  #inventario;    
  #limiteInventario; 
  #vivo;           

  constructor(nome) {
    this.#nome = nome;
    this.#local = null;
    this.#inventario = [];
    this.#limiteInventario = 3;
    this.#vivo = true;
  }
// GETTERS/SETTER
  get nome() {
    return this.#nome;
  }

  get local() {
    return this.#local;
  }

  get inventario() {
    return [...this.#inventario];
  }

  get limiteInventario() {
    return this.#limiteInventario;
  }

  get vivo() {
    return this.#vivo;
  }

  set vivo(valor) {
    this.#vivo = valor;
  }

  mover(sala) {
    if (sala.nome === "laboratório") {
      const lanterna = this.#inventario.find(o => o.nome === "lanterna");

      if (!lanterna) {
        console.log("O laboratório está completamente escuro...");
        console.log("Você entrou sem iluminação e acabou se perdendo.");
        console.log("💀 Você perdeu o jogo!");
        this.#vivo = false;
        return;
      }

       if (lanterna.energia <= 0) {
        console.log("Sua lanterna não tem mais energia!");
        console.log("Você entrou no laboratório no escuro e acabou se perdendo.");
        console.log("💀 Você perdeu o jogo!");
        this.#vivo = false;
        return;
      }
    }

    this.#local = sala;
    console.log("Você se moveu para: " + sala.nome);
    console.log(sala.descricao);
    this.mostrarObjetos();
  }

  examinarSala() {
    console.log("Você está em: " + this.#local.nome);
    console.log(this.#local.descricao);

    if (this.#local.objetos.length === 0) {
      console.log("Não há objetos aqui.");
    } else {
      console.log("Objetos na sala:");
      for (const obj of this.#local.objetos) {
        console.log("- " + obj.descrever());
      }
    }
  }

  mostrarObjetos() {
    if (this.#local.objetos.length === 0) {
      console.log("Não há objetos aqui.");
    } else {
      console.log("Você vê aqui:");
      for (const obj of this.#local.objetos) {
        console.log("- " + obj.nome);
      }
    }
  }

  pegar(itemNome) {
    if (this.#inventario.length >= this.#limiteInventario) {
      console.log("Sua mochila está cheia! Descarte algo antes de pegar.");
      return;
    }

    const obj = this.#local.removerObjeto(itemNome);
    if (obj) {
      this.#inventario.push(obj);
      console.log("Você pegou o item: " + obj.nome);

      // Verifica se o objeto tem um método pegar especial
      if (typeof obj.pegar === 'function') {
        obj.pegar(this);
      }
    } else {
      console.log("Esse item não está aqui.");
    }
  }

  descartar(itemNome) {
    for (let i = 0; i < this.#inventario.length; i++) {
      if (this.#inventario[i].nome === itemNome) {
        const removido = this.#inventario.splice(i, 1)[0];
        this.#local.adicionarObjeto(removido);
        console.log("Você descartou o item: " + removido.nome);
        return;
      }
    }
    console.log("Você não tem esse item.");
  }

  usar(itemNome) {
    let objeto = this.#inventario.find(o => o.nome === itemNome);
    if (!objeto) {
      console.log("Você não tem esse item.");
      return;
    }

    if (typeof objeto.usar === 'function') {
      objeto.usar(); 
      
      if (objeto.nome === "alicate") {
        let caixa = this.#local.objetos.find(o => o.nome === "caixa");
        if (caixa) {
          console.log("Você abriu a caixa e encontrou uma chave dourada!");
          this.#local.adicionarObjeto(new ChaveDourada());
          this.#local.removerObjeto("caixa");
        }
      }

      else if (objeto.nome === "lanterna") {
      // O consumo de energia é tratado automaticamente
      }
 
      else if (objeto.nome === "chave-dourada") {
        if (this.#local.nome === "cofre") {
          console.log("Você usou a chave dourada e abriu o cofre!");
        } else {
          console.log("Não há nada aqui para abrir com essa chave.");
        }
      }
      else {
        console.log("Você usou " + objeto.nome + ", mas nada aconteceu.");
      }
    }
  }


  mostrarInventario() {
    if (this.#inventario.length === 0) {
      console.log("Sua mochila está vazia.");
    } else {
      console.log("Você carrega:");
      for (const obj of this.#inventario) {
        console.log("- " + obj.descrever());
      }
    }
  }

  temItem(nome) {
    return this.#inventario.some(o => o.nome === nome);
  }
}