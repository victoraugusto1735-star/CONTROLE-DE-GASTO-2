// Funções utilitárias
const obterElemento = (id) => document.getElementById(id);
const formatarMoeda = (valor) =>
    valor.toFixed(2).replace(".", ",");

// funções puras
export const valornegativo = (valor) =>
    isNaN(valor) || valor <= 0;

export const atualizarInterface = (gastosPorCategoria) => {
    const categorias = gastosPorCategoria.categorias;

    categorias.forEach(({ nome, valor }) => {
        const elemento = obterElemento(nome);
        if (elemento) {
            elemento.textContent = `R$ ${formatarMoeda(valor)}`;
        }
    });

    const elementoTotal = obterElemento("total");
    elementoTotal.textContent = `R$ ${formatarMoeda(
        gastosPorCategoria.obterTotal()
    )}`;
};
