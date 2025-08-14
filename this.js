const pessoa = {
  nome: "Maria",
  idade: 30,
  apresentar: function() {
    console.log(`Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos.`);
  }
};

pessoa.apresentar(); // Saída: Olá, meu nome é Maria e eu tenho 30 anos.

//Arrow functions e o this
// const pessoa = {
//   nome: "João",
//   idade: 25,
//   apresentar: () => {
//     console.log(`Olá, meu nome é ${this.nome} e eu tenho ${this.idade} anos.`);
//   }
// };

// pessoa.apresentar(); // Saída: Olá, meu nome é undefined e eu tenho undefined anos.