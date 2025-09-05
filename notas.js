const { question: prompt } = require("readline-sync");

class Aluno{
    constructor(nome,notas){
        this.nome=nome;
        this.notas=[];
    }
     adicionar(nota){
        if(typeof nota==="number"&& nota>=0 && nota<=10){
            this.notas.push(nota)
        }else{
            console.log("Valor invalido")
        }
     }
     calcular(){
        if(this.notas.length===0){
            return 0;
        }
        const soma=this.notas.reduce((total,nota)=>total+nota,0);
        return soma/this.notas.length;
     }
}
const aluno1 = new Aluno("Maria");
aluno1.adicionar(8);
aluno1.adicionar(9);
aluno1.adicionar(7);

console.log(`Média de ${aluno1.nome}: ${aluno1.calcular().toFixed(2)}`);