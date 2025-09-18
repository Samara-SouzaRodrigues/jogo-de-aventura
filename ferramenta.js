import { Objeto } from "./objeto.js";

// HERANÇA: Ferramenta extends Objeto
export class Ferramenta extends Objeto {
  #usosMaximos;    // ENCAPSULAMENTO
  #usosRestantes;  // ENCAPSULAMENTO

  constructor(nome, descricao, usosMaximos = -1) {
    super(nome, descricao, true); // interativo = true
    this.#usosMaximos = usosMaximos;
    this.#usosRestantes = usosMaximos;
  }

  // GETTER para acesso controlado
  get usosRestantes() {
    return this.#usosRestantes;
  }

  // Método para usar a ferramenta (POLIMORFISMO)
  usar() {
    if (this.#usosMaximos === -1) return true; // ilimitado
    
    if (this.#usosRestantes > 0) {
      this.#usosRestantes--;
      return true;
    }
    return false;
  }
}

// SUBCLASSES com comportamentos específicos
export class Lanterna extends Ferramenta {
  constructor() {
    super("lanterna", "Pode iluminar até 3 vezes. Tem bateria.", 3);
    this.energia = 3; 
  }

  // SOBRESCRITA do método usar 
  usar() {
    const sucesso = super.usar();
    if (sucesso) {
      this.energia--; 
      console.log(`Você usou a lanterna. Energia restante: ${this.energia}`);
    } else {
      console.log("A lanterna está sem bateria!");
    }
    return sucesso;
  }
}

export class Alicate extends Ferramenta {
  constructor() {
    super("alicate", "Ferramenta útil para cortar coisas.", 1);
  }

  usar() {
    const sucesso = super.usar();
    if (sucesso) {
      console.log("Você usou o alicate.");
    } else {
      console.log("O alicate já foi usado.");
    }
    return sucesso;
  }
}

export class ChaveDourada extends Ferramenta {
  constructor() {
    super("chave-dourada", "Uma chave que abre o cofre.", -1);
  }

  usar() {
    console.log("Você usou a chave dourada.");
    return true;
  }
}

export class Caixa extends Objeto {
  constructor() {
    super("caixa", "Uma caixa trancada que pode ser aberta com o alicate.", true);
  }
}

export class Tesouro extends Objeto {
  constructor() {
    super("tesouro", "O tesouro brilhante!", true);
  }
  
  pegar(jogador) {
    console.log("🎉 Parabéns, você encontrou o tesouro e venceu o jogo!");
    jogador.vivo = false;
  }
}