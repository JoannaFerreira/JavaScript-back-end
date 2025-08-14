const estudante = {
    nome: 'Joanna',
    idade: 27,
    cpf: '123456789009',
    turma:'JavaScrinpt',
    bolsista: true,
    telefones: [551199999998, 55999999983],
    media: 7.5,
    estaAprovado: function(mediaBase) {
        return this.media >= mediaBase ? true : false
    }
}

console.log(estudante.estaAprovado(7));
