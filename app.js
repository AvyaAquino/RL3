class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }

    get dddMaiusculo() { return String(this.ddd).toUpperCase(); }
    get dddMinusculo() { return String(this.ddd).toLowerCase(); }
    
    detalhe() {
        return `ddd: ${this.ddd} numero: ${this.numero}`;
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    get cidadeMaiusculo() { return this.cidade.toUpperCase(); }
    get cidadeMinusculo() { return this.cidade.toLowerCase(); }
    
    get ruaMaiusculo() { return this.rua.toUpperCase(); }
    get ruaMinusculo() { return this.rua.toLowerCase(); }

    detalhe() {
        return `Estado: ${this.estado} cidade: ${this.cidade} rua: ${this.rua} numero: ${this.numero}`;
    }
}

class Cliente {
    #cpf 

    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf; 
        this.endereco = endereco;
        this.telefones = new Set(); 
    }

    get cpf() {
        return this.#cpf;
    }

    get nomeMaiusculo() { return this.nome.toUpperCase(); }
    get nomeMinusculo() { return this.nome.toLowerCase(); }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    detalhe() {
        let saida = `Nome: ${this.nome}\n`;
        saida += this.endereco.detalhe() + "\n";
        
        this.telefones.forEach(tel => {
            saida += tel.detalhe() + "\n";
        });
        
        return saida;
    }
}

class Empresa {
    #cnpj 

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set(); 
        this.telefones = new Set(); 
    }

    get cnpj() {
        return this.#cnpj;
    }

    get razaoSocialMaiusculo() { return this.razaoSocial.toUpperCase(); }
    get nomeFantasiaMaiusculo() { return this.nomeFantasia.toUpperCase(); }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    detalhe() {
        let saida = `Razão Social: ${this.razaoSocial}\n`;
        saida += `Nome fantasia: ${this.nomeFantasia}\n`;
        saida += `----------------------------------\n`;
        
        this.clientes.forEach(cliente => {
            saida += cliente.detalhe() + "\n";
        });

        return saida;
    }
}


const endSP = new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '542');
const endRJ = new Endereco('MG', 'Belo Horizonte', 'Rua das Acácias', '123');

const minhaEmpresa = new Empresa('Psikolera', 'Musica', '12.345.678/0001-23', endSP);

minhaEmpresa.adicionarTelefone(new Telefone('12', '12345678'));
minhaEmpresa.adicionarTelefone(new Telefone('31', '87654321'));

const clientesDados = [
    { nome: 'Cindy', cpf: '111.111.111-11' },
    { nome: 'Franco', cpf: '222.222.222-22' },
    { nome: 'Alê', cpf: '333.333.333-33' },
    { nome: 'Eloy', cpf: '444.444.444-44' },
    { nome: 'Caio', cpf: '555.555.555-55' }
];

clientesDados.forEach(dado => {
    let cli = new Cliente(dado.nome, dado.cpf, endSP);
    
    cli.adicionarTelefone(new Telefone('12', '912345678'));
    cli.adicionarTelefone(new Telefone('12', '987654321'));
    
    minhaEmpresa.adicionarCliente(cli);
});

console.log(minhaEmpresa.detalhe());
