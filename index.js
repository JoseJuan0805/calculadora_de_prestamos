let monto = document.querySelector("#monto");
let interes = document.querySelector("#interes");
let tiempo = document.querySelector("#tiempo");
let boton = document.querySelector("#boton");
let resultado = document.querySelector("#resultado");


const formato = new Intl.NumberFormat("es-DO");

function limpiarNumero(valor) {
    return parseFloat(valor.replace(/,/g, "")) || 0;
}

[monto, interes, tiempo].forEach(input => {
    input.addEventListener("input", () => {
        let valor = limpiarNumero(input.value);
        if (valor) {
            input.value = formato.format(valor);
        }
    });
});

function calcular() {
    let principal = limpiarNumero(monto.value);
    let tasaAnual = limpiarNumero(interes.value);
    let meses = limpiarNumero(tiempo.value);

    let tasaMensual = tasaAnual / 100 / 12;
    let pagoMensual = (tasaMensual * principal) / (1 - Math.pow(1 + tasaMensual, -meses));
    let totalPagado = pagoMensual * meses;
    let interesTotal = totalPagado - principal;

    resultado.innerHTML = `
        <div class="alert alert-info" role="alert">
            <strong>Cuota mensual estimada:</strong> DOP ${formato.format(pagoMensual.toFixed(2))} <br>
            <strong>Total de interes pagado:</strong> DOP ${formato.format(interesTotal.toFixed(2))}
        </div>
    `;
}

boton.addEventListener("click", calcular);