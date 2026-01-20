export class Categoria {
    // Encapsulamento com campos privados
    #nome;
    #valor;

    constructor(nome) {
        this.#nome = nome;
        this.#valor = 0;
    }

    // getters
    get valor() {
        return this.#valor;
    }

    get nome() {
        return this.#nome;
    }

    // manipulação do estado
    adicionarValor(valor) {
        this.#valor += parseFloat(valor);
    }
}

export class ListaGastosPorCategoria {
    #categorias;

    // rest operator
    constructor(...categorias) {
        this.#categorias = categorias;
    }

    get categorias() {
        return this.#categorias;
    }

    // programação funcional
    obterCategoria(nome) {
        return this.#categorias.find(
            (categoria) => categoria.nome === nome
        );
    }

    obterTotal() {
        // reduce
        return this.#categorias.reduce(
            (total, categoria) => total + categoria.valor,
            0
        );
    }
}
