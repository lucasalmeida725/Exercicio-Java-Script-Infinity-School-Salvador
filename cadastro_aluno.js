const readline = require('readline-sync');

function Cadastrar(){
    let nome=readline.question("Qual seu nome:");
    let nota1=parseFloat(readline.question("Digite sua nota 1:"))
    let nota2=parseFloat(readline.question("Digite sua nota 2:"))
    let nota3=parseFloat(readline.question("Digite sua nota 3:"))
    return{nome,nota1,nota2, nota3};
}

function Calcular(nota1,nota2,nota3){
    let media=(nota1+nota2+nota3)/3;
    return media;
}

function Mostra(aluno){
    console.log("Nome do aluno:"+aluno.nome);
    console.log("Nota 1:"+aluno.nota1);
    console.log("Nota 2:"+aluno.nota2);
    console.log("Nota 3:"+aluno.nota3);
    let media=Calcular(aluno.nota1,aluno.nota2,aluno.nota3);
    if(media>=7){
        console.log("Aprovado:"+media)
    }else{
        console.log("Reprovado:"+media)
    }

}
let array=[];

for(let i=0;i<3;i++){
    let aluno=Cadastrar();
    array.push(aluno);
}

console.log("Resultado");
array.forEach(Mostra)

