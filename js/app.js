// modularização (ES Modules)
import { Categoria, ListaGastosPorCategoria } from "./classes.js";
import { valornegativo, atualizarInterface } from "./utils.js";

// Instância das classes
const gastosPorCategoria = new ListaGastosPorCategoria(
    new Categoria("alimentação"),
    new Categoria("transporte"),
    new Categoria("lazer"),
    new Categoria("outros")
);

// Manipulação do DOM
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (evento) => {
    // prevenção do comportamento padrão
    evento.preventDefault();

    const valorInformado = parseFloat(formulario.elements.valor.value);
    const categoriaInformada = formulario.elements.categoria.value;

    if (valornegativo(valorInformado) || !categoriaInformada) {
        alert("Valor inválido");
        return;
    }

    const categoria = gastosPorCategoria.obterCategoria(categoriaInformada);
    categoria.adicionarValor(valorInformado);

    atualizarInterface(gastosPorCategoria);
    formulario.reset();
});



 