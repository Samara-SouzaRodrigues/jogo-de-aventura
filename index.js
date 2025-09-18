// Arquivo principal do jogo — inicia a execução
import { JogoAventura } from "./jogo.js";

// Criando o jogo
const jogo = new JogoAventura();

// Iniciando o jogo
console.log("===================================");
console.log("        JOGO DE AVENTURA");
console.log("===================================");
console.log("Início do jogo!");
console.log("Seu objetivo é explorar as salas, usar ferramentas");
console.log("e encontrar o tesouro escondido no cofre.");
console.log("Boa sorte!\n");

jogo.iniciar();
