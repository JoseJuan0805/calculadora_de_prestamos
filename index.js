const monto = document.querySelector("#monto"),
      interes = document.querySelector("#interes"),
      tiempo = document.querySelector("#tiempo"),
      boton = document.querySelector("#boton"),
      resultado = document.querySelector("#resultado"),
      formato = new Intl.NumberFormat("es-DO");

const limpiar = v => parseFloat(v.replace(/,/g, "")) || 0;

[monto, interes, tiempo].forEach(input =>
  input.addEventListener("input", () =>
    input.value = limpiar(input.value) ? formato.format(limpiar(input.value)) : ""
  )
);

function calcular() {
  const principal = limpiar(monto.value),
        tasaMensual = limpiar(interes.value) / 100 / 12,
        meses = limpiar(tiempo.value),
        pago = (tasaMensual * principal) / (1 - Math.pow(1 + tasaMensual, -meses)),
        total = pago * meses,
        interesTotal = total - principal;

  resultado.innerHTML = `
    <div class="alert alert-info">
      <strong>Cuota mensual:</strong> DOP ${formato.format(pago.toFixed(2))}<br>
      <strong>Interés total:</strong> DOP ${formato.format(interesTotal.toFixed(2))}
    </div>`;
}

boton.addEventListener("click", calcular);
