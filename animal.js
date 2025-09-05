const { question: prompt } = require("readline-sync");

class Animal{
   constructor(nome,idade,tipo){
       this.nome=nome;
       this.idade=idade;
       this.tipo=tipo;
   }
   emitir(){
       console.log("O animal esta emitindo som")
   }
}

class Cachorro extends Animal{
   constructor(nome,idade){
       super(nome,idade,'cachorro');
   }
   emitir(){
       console.log("Au au")
   }
}

class Gato extends Animal{
   constructor(nome,idade){
       super(nome,idade,'gato')
   }
   emitir(){
       console.log('miau miau')
   }
}



const an=[];

while(true){
   console.log("1-Adicionar")
   console.log("2-sair")
   console.log("3-Listar cachorros")
   console.log("4-listar gato")
   let opcao=parseInt(prompt("Digite a opcao que deseja"))
   switch(opcao){
       case 1:
           const nome=prompt("Digite o nome do animal:")
           const idade=parseInt(prompt("Digite a idade do animal:"))
           const tipo=prompt("Digite o tipo do animal")
           if(tipo=="cachorro"){
               const dog=new Cachorro(nome,idade,tipo);
               an.push(dog)
           }else if(tipo=="gato"){
               const cat = new Gato(nome,idade,tipo);
               an.push(cat);  
           }else{
               console.log("Invalido")
               break;
           }
           break;
           case 2:
                process.exit();
           case 3:
             console.log("Lista de cachorro")
                an.forEach(animal => {
                if (animal instanceof Cachorro) {
                    console.log(`${animal.nome}, ${animal.idade} anos`);
                    animal.emitir();
                }
            });
                break;
            case 4:
                an.forEach(animal => {
                if (animal instanceof Gato) {
                    console.log(`${animal.nome}, ${animal.idade} anos`);
                    animal.emitir();
                }
                });
            break;
            default:
                console.log("Comando invalido")
            }
}
