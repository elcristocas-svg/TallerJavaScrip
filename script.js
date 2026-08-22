alert("--Ejercicios Taller Condicionales 2--");

// Ejercicio 1: Par / Impar y Positivo / Negativo
{
  const entrada = prompt("Ingresa un número:");
  const numero = Number(entrada);

  if (isNaN(numero)) {
    console.log("Por favor, ingresa un número válido.");
  } else {
    let paridad = (numero % 2 === 0) ? "par" : "impar";
    let signo = "neutro (cero)";
    if (numero > 0) signo = "positivo";
    if (numero < 0) signo = "negativo";

    alert(`El número ${numero} es ${paridad} y es ${signo}.`);
  }
}

// Ejercicio 2: Número Mayor y Menor
{
  const primerInput = prompt("Ingresa el primer número:");
  const segundoInput = prompt("Ingresa el segundo número:");

  const num1 = Number(primerInput);
  const num2 = Number(segundoInput);

  if (isNaN(num1) || isNaN(num2)) {
    alert("Por favor, ingresa números válidos.");
  } else if (num1 > num2) {
    alert(`El número mayor es ${num1} y el menor es ${num2}.`);
  } else if (num2 > num1) {
    alert(`El número mayor es ${num2} y el menor es ${num1}.`);
  } else {
    alert(`Ambos números son iguales (${num1}).`);
  }
}

// Ejercicio 3: Día de la semana
{
  const entrada = prompt("Ingresa un número del 1 al 7:");
  const diaNumero = parseInt(entrada);

  switch (diaNumero) {
    case 1: alert("El día 1 es Lunes."); break;
    case 2: alert("El día 2 es Martes."); break;
    case 3: alert("El día 3 es Miércoles."); break;
    case 4: alert("El día 4 es Jueves."); break;
    case 5: alert("El día 5 es Viernes."); break;
    case 6: alert("El día 6 es Sábado."); break;
    case 7: alert("El día 7 es Domingo."); break;
    default: alert("Número inválido. Debes ingresar un número del 1 al 7."); break;
  }
}

// Ejercicio 4: Etapa de la persona
{
  const entrada = prompt("Ingresa tu edad:");
  const edad = parseInt(entrada);

  if (isNaN(edad) || edad < 0) {
    alert("Por favor, ingresa una edad válida.");
  } else {
    let etapa = "";
    if (edad < 18) etapa = "Adolescente";
    else if (edad <= 28) etapa = "Adulto adolescente";
    else if (edad <= 49) etapa = "Adulto";
    else etapa = "Adulto mayor";

    alert(`Tu etapa es: ${etapa}`);
  }
}

// Ejercicio 5: Factura de venta
{
  const p1 = Number(prompt("Ingresa el precio del primer producto:"));
  const p2 = Number(prompt("Ingresa el precio del segundo producto:"));
  const p3 = Number(prompt("Ingresa el precio del tercer producto:"));

  if (isNaN(p1) || isNaN(p2) || isNaN(p3) || p1 < 0 || p2 < 0 || p3 < 0) {
    alert("Por favor, ingresa precios válidos.");
  } else {
    const subtotal = p1 + p2 + p3;
    const metodoPago = prompt("Selecciona método de pago:\n1. Efectivo\n2. Cupón (3% desc)\n3. Crédito (5% recargo)");

    let valorFinal = subtotal;
    let detalleAjuste = "Sin recargo ni descuento";

    if (metodoPago === "1") {
      detalleAjuste = "Pago en efectivo ($0 adicionales)";
    } else if (metodoPago === "2") {
      const descuento = subtotal * 0.03;
      valorFinal = subtotal - descuento;
      detalleAjuste = `Descuento del 3% (-$${descuento.toFixed(2)})`;
    } else if (metodoPago === "3") {
      const recargo = subtotal * 0.05;
      valorFinal = subtotal + recargo;
      detalleAjuste = `Recargo del 5% (+$${recargo.toFixed(2)})`;
    }

    if (["1", "2", "3"].includes(metodoPago)) {
      alert(`--- FACTURA DE VENTA ---\nSubtotal: $${subtotal.toFixed(2)}\nAjuste: ${detalleAjuste}\nTOTAL A PAGAR: $${valorFinal.toFixed(2)}`);
    } else {
      alert("Opción de pago no válida.");
    }
  }
}

// Ejercicio 6: Promedio de notas
{
  const nota1 = Number(prompt("Ingresa la primera nota (0 a 5):"));
  const nota2 = Number(prompt("Ingresa la segunda nota (0 a 5):"));
  const nota3 = Number(prompt("Ingresa la tercera nota (0 a 5):"));

  if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3) || nota1 < 0 || nota1 > 5 || nota2 < 0 || nota2 > 5 || nota3 < 0 || nota3 > 5) {
    alert("Por favor, ingresa notas válidas dentro del rango de 0 a 5.");
  } else {
    const promedio = (nota1 + nota2 + nota3) / 3;
    let nivel = "";

    if (promedio < 2.0) nivel = "Malo";
    else if (promedio < 3.0) nivel = "Debe recuperar";
    else if (promedio <= 3.9) nivel = "Regular";
    else if (promedio <= 4.4) nivel = "Bueno";
    else nivel = "Muy bueno";

    alert(`Promedio final: ${promedio.toFixed(2)}\nNivel: ${nivel}`);
  }
}

// Ejercicio 7: Edad según fecha de nacimiento
{
  const diaNac = parseInt(prompt("Ingresa tu día de nacimiento (1-31):"));
  const mesNac = parseInt(prompt("Ingresa tu mes de nacimiento (1-12):"));
  const anioNac = parseInt(prompt("Ingresa tu año de nacimiento (ej. 1995):"));

  if (isNaN(diaNac) || isNaN(mesNac) || isNaN(anioNac)) {
    alert("Por favor, ingresa datos numéricos válidos.");
  } else {
    const fechaActual = new Date();
    const diaActual = fechaActual.getDate();
    const mesActual = fechaActual.getMonth() + 1;
    const anioActual = fechaActual.getFullYear();

    let edadCalculada = anioActual - anioNac;

    if (mesActual < mesNac || (mesActual === mesNac && diaActual < diaNac)) {
      edadCalculada--;
    }

    if (edadCalculada < 0) {
      alert("La fecha de nacimiento no puede ser posterior a la fecha actual.");
    } else {
      alert(`Tienes ${edadCalculada} años.`);
    }
  }
}

// Ejercicio 8: Costo Hospitalización
{
  const edad = parseInt(prompt("Ingresa la edad del paciente:"));
  const dias = parseInt(prompt("Ingresa los días de hospitalización:"));

  if (isNaN(edad) || isNaN(dias) || edad < 0 || dias <= 0) {
    alert("Por favor, ingresa edad y días válidos.");
  } else {
    let costoDia = 0;
    let porcentajeRecargo = 0;

    if (edad <= 10) {
      if (dias <= 1) { costoDia = 20000; porcentajeRecargo = 0; }
      else if (dias <= 4) { costoDia = 30000; porcentajeRecargo = 0; }
      else if (dias <= 7) { costoDia = 25000; porcentajeRecargo = 0.05; }
      else { costoDia = 15000; porcentajeRecargo = 0.10; }
    } else if (edad <= 17) {
      if (dias <= 1) { costoDia = 20000; porcentajeRecargo = 0; }
      else if (dias <= 4) { costoDia = 30000; porcentajeRecargo = 0; }
      else if (dias <= 7) { costoDia = 25000; porcentajeRecargo = 0; }
      else { costoDia = 15000; porcentajeRecargo = 0.10; }
    } else if (edad <= 49) {
      if (dias <= 1) { costoDia = 20000; porcentajeRecargo = 0; }
      else if (dias <= 4) { costoDia = 30000; porcentajeRecargo = 0; }
      else if (dias <= 7) { costoDia = 25000; porcentajeRecargo = 0; }
      else { costoDia = 15000; porcentajeRecargo = 0.15; }
    } else {
      if (dias <= 1) { costoDia = 20000; porcentajeRecargo = 0; }
      else if (dias <= 4) { costoDia = 30000; porcentajeRecargo = 0; }
      else if (dias <= 7) { costoDia = 25000; porcentajeRecargo = 0.15; }
      else { costoDia = 15000; porcentajeRecargo = 0.20; }
    }

    const subtotal = costoDia * dias;
    const valorRecargo = subtotal * porcentajeRecargo;
    const totalPagar = subtotal + valorRecargo;

    alert(
      `-- LIQUIDACIÓN DE HOSPITALIZACIÓN --\n` +
      `Días de hospitalización: ${dias} día(s)\n` +
      `Valor costo por día: $${costoDia.toLocaleString()}\n` +
      `Subtotal: $${subtotal.toLocaleString()}\n` +
      `Valor del recargo (${porcentajeRecargo * 100}%): $${valorRecargo.toLocaleString()}\n` +
      `--------------------------------------\n` +
      `TOTAL A PAGAR: $${totalPagar.toLocaleString()}`
    );
  }
}