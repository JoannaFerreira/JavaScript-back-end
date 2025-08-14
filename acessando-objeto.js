const estudante = {
    nome: 'Joanna',
    idade: 27,
    cpf: '123456789009',
    turma:'JavaScrinpt'
}

function exibeInfoEstudante(objEstudante, infoEstudante){
    return objEstudante[infoEstudante];
}
console.log(estudante['nome']);
console.log(estudante['cpf']);

console.log(exibeInfoEstudante(estudante, 'nome'))
console.log(exibeInfoEstudante(estudante, 'cpf'))