const estudante = {
    nome: 'Joanna',
    idade: 27,
    cpf: '123456789009',
    turma:'JavaScrinpt',
    bolsista: true,
    telefones: [551199999998, 55999999983],
    endereco:[{
        rua: 'Rua Josepg Climber',
        numero: '45',
        complemento: 'apto 43'
    },
    {
    rua: ' Rua Dona Clotilde',
        numero: '71',
        complemento: null
    }]   
}

for (let chave in estudante){
    const tipo = typeof estudante[chave];
    if( tipo !== 'object' && tipo !== ' function') {
        const texto = `a chave ${chave} tem o valor ${estudante[chave]} `
         console.log(texto);  
    }
  
}


