const estudante =  require('./estudante.json');

const stringEstudante =  JSON.stringify(estudante);
// console.log(stringEstudante);
// console.log(typeof stringEstudante);


const objEstudantes = JSON.parse(stringEstudante);
console.log(objEstudantes);
console.log(typeof objEstudantes);
console.log(objEstudantes.nome);



