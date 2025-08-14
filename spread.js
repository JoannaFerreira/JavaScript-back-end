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

function exibirTelefones(telefone1, telefone2) {
    console.log(`ligar para ${telefone1}`);
    console.log(`ligar para ${telefone2}`);    
}

exibirTelefones(estudante.telefones[0], estudante.telefones[1]);
exibirTelefones(...estudante.telefones);

const dadoEnvio = {
    destinatario: estudante.nome,
    ...estudante.endereco[0]
}
console.log(dadoEnvio);

const objetoOriginal = {
  nome: "GPT",
  linguagem: "JavaScript",
  framework: "Node.js",
  versao: "14.17.3"
};

const objetoNovo = {
  ...objetoOriginal,
  atualizacao: "15.0.0"
}
console.log(objetoNovo);
