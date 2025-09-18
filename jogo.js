// Representa o jogo 
import { Jogador } from "./jogador.js";
import { Sala } from "./sala.js";
import { Objeto } from "./objeto.js";
import { Comandos } from "./comandos.js";
import { Lanterna, Alicate, ChaveDourada, Caixa, Tesouro } from "./ferramenta.js";

export class JogoAventura {
  #jogador;          
  #comandos;         
  #salasEObjetos;   

  constructor() {
    this.#jogador = null;
    this.#comandos = null;
    this.#salasEObjetos = {};
  }

  iniciar() {
    this.criarSalas();
    this.#comandos = new Comandos(this.#jogador, this.#salasEObjetos);

    while (true) {
      const continuar = this.#comandos.lerComando();
      if (!continuar) break;
    }
  }

  criarSalas() {
    // Criando salas
    const entrada = new Sala("entrada", "Você está na entrada do porão.");
    const biblioteca = new Sala("biblioteca", "Uma sala cheia de livros empoeirados.");
    const oficina = new Sala("oficina", "Uma oficina com ferramentas espalhadas.");
    const corredor = new Sala("corredor", "Um corredor escuro. Melhor ter luz...");
    const laboratorio = new Sala("laboratório", "Um laboratório abandonado, cheio de riscos.");
    const cofre = new Sala("cofre", "Aqui está o cofre com o tesouro!");
    
    // Ligando as salas
    entrada.saidas = { "biblioteca": biblioteca, "oficina": oficina };
    biblioteca.saidas = { "entrada": entrada, "corredor": corredor };
    oficina.saidas = { "entrada": entrada };
    corredor.saidas = { "biblioteca": biblioteca, "laboratório": laboratorio };
    laboratorio.saidas = { "corredor": corredor, "cofre": cofre };
    cofre.saidas = { "laboratório": laboratorio };

    // Criando objetos e ferramentas
    const livro = new Objeto("livro", "Um livro antigo cheio de símbolos estranhos.");
    const caixa = new Caixa();
    const tesouro = new Tesouro();
    const alicate = new Alicate();
    const lanterna = new Lanterna();
    const chaveDourada = new ChaveDourada();

    // Colocando objetos nas salas
    biblioteca.adicionarObjeto(livro);
    oficina.adicionarObjeto(alicate);
    oficina.adicionarObjeto(caixa);
    corredor.adicionarObjeto(lanterna);
    cofre.adicionarObjeto(tesouro);

    // Salvando para usar depois
    this.#salasEObjetos = { entrada, biblioteca, oficina, corredor, laboratorio, cofre };

    // Criando jogador
    this.#jogador = new Jogador("Herói");
    this.#jogador.mover(entrada);
  }
}