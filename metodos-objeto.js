const estudante = {
    nome: 'Joanna',
    idade: 27,
    cpf: '123456789009',
    turma:'JavaScrinpt',
    bolsista: true,
    telefones: [551199999998, 55999999983],
    // enderecos:[{
    //     rua: 'Rua Josepg Climber',
    //     numero: '45',
    //     complemento: 'apto 43'
    // },
    // {
    // rua: ' Rua Dona Clotilde',
    //     numero: '71',
    //     complemento: null
    // }]   
}
 const chavesObjeto =  Object.keys(estudante);
console.log(chavesObjeto);

if (!chavesObjeto.includes('enderecos')){
    console.error('é necessário ter um endereço cadastrado');    
}