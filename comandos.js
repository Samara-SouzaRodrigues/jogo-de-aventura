import promptSync from "prompt-sync";
const prompt = promptSync();

export class Comandos {
  #jogador
  #salas
  
  constructor(jogador, salas) {
    this.#jogador = jogador;
    this.#salas = salas;
  }

lerComando() {
  if (!this.#jogador.vivo) {
    console.log("O jogo terminou.");
    return false;
  }

  console.log("\nO que deseja fazer?");
  console.log("1. Ir para outra sala");
  console.log("2. Examinar sala");
  console.log("3. Pegar item");
  console.log("4. Usar item");
  console.log("5. Descartar item");
  console.log("6. Ver inventário");
  console.log("7. Encerrar jogo");

  let opcao = prompt("> ");

  if (opcao === "1") {
    this.mover();
  } else if (opcao === "2") {
    this.#jogador.examinarSala();
  } else if (opcao === "3") {
    this.pegar();
  } else if (opcao === "4") {
    this.usar();
  } else if (opcao === "5") {
    this.descartar();
  } else if (opcao === "6") {
    this.#jogador.mostrarInventario();
  } else if (opcao === "7") {
    console.log("Você encerrou o jogo. Até mais!");
    return false;
  } else {
    console.log("Opção inválida. Tente de novo.");
  }

  return true;
}

  mover() {
    let salaAtual = this.#jogador.local;
    let nomesSaidas = Object.keys(salaAtual.saidas);

    if (nomesSaidas.length === 0) {
      console.log("Não há saída daqui.");
      return;
    }

    console.log("Para onde deseja ir?");
    for (let i = 0; i < nomesSaidas.length; i++) {
      console.log((i + 1) + ". " + nomesSaidas[i]);
    }

    let escolha = prompt("> ");
    let idx = parseInt(escolha) - 1;

    if (idx >= 0 && idx < nomesSaidas.length) {
      let destino = salaAtual.saidas[nomesSaidas[idx]];

      // regra especial: cofre precisa da chave dourada
      if (destino.nome === "cofre" && !this.#jogador.temItem("chave-dourada")) {
        console.log("O cofre está trancado. Você precisa da chave dourada.");
        return;
      }

      this.#jogador.mover(destino);
    } else {
      console.log("Escolha inválida.");
    }
  }

  pegar() {
    let salaAtual = this.#jogador.local;

    if (salaAtual.objetos.length === 0) {
      console.log("Não há nada para pegar aqui.");
      return;
    }

    console.log("Qual item deseja pegar?");
    for (let i = 0; i < salaAtual.objetos.length; i++) {
      console.log((i + 1) + ". " + salaAtual.objetos[i].nome);
    }

    let escolha = prompt("> ");
    let idx = parseInt(escolha) - 1;

    if (idx >= 0 && idx < salaAtual.objetos.length) {
      let item = salaAtual.objetos[idx];
      this.#jogador.pegar(item.nome);
    } else {
      console.log("Escolha inválida.");
    }
  }

  usar() {
    if (this.#jogador.inventario.length === 0) {
      console.log("Seu inventário está vazio.");
      return;
    }

    console.log("Qual item deseja usar?");
    for (let i = 0; i < this.#jogador.inventario.length; i++) {
      console.log((i + 1) + ". " + this.#jogador.inventario[i].nome);
    }

    let escolha = prompt("> ");
    let idx = parseInt(escolha) - 1;

    if (idx >= 0 && idx < this.#jogador.inventario.length) {
      let item = this.#jogador.inventario[idx];
      this.#jogador.usar(item.nome);
    } else {
      console.log("Escolha inválida.");
    }
  }

  descartar() {
    if (this.#jogador.inventario.length === 0) {
      console.log("Seu inventário está vazio.");
      return;
    }

    console.log("Qual item deseja descartar?");
    for (let i = 0; i < this.#jogador.inventario.length; i++) {
      console.log((i + 1) + ". " + this.#jogador.inventario[i].nome);
    }

    let escolha = prompt("> ");
    let idx = parseInt(escolha) - 1;

    if (idx >= 0 && idx < this.#jogador.inventario.length) {
      let item = this.#jogador.inventario[idx];
      this.#jogador.descartar(item.nome);
    } else {
      console.log("Escolha inválida.");
    }
  }
}
