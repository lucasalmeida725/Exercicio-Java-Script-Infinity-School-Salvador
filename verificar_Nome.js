const { question: prompt } = require("readline-sync")
const nome=[]

for(i=0;i<4;i++){
   let digitar=prompt("Qual seu nome:?")
   nome.push(digitar);
}

const Filtrar=nome.filter((nomes)=>{
return nomes.length>3;
});

const achar=nome.filter((nomes)=>{
return nomes.startsWith("N");
});

const verficar=nome.filter((nomes)=>{
return nomes.toLowerCase().includes("a");
})
console.log(verficar);
console.log(Filtrar);
console.log(achar);

