alert("--Ejercicios del taller--");

let sueldo = prompt ("--EJERCICIO 1: CALCULO DE SALARIO --\n\nIngrese sueldo del empleado");
let salud;
let pension;
let salarioApagar;
//proceso o calculos
salud = sueldo * 0.04;
pension = sueldo * 0.07;
salarioApagar = sueldo - (salud + pension);
//datos salida
alert(
    "Salario del empleado es :"+ sueldo +"\n"+
    "el descuento en salud es: "+ salud +"\n"+
    "el descuento en pension es "+ pension +"\n"+
    "Salario a pagar es : "+ salarioApagar
);

//Aplica la fórmula a = (b*h)/2 para calcular el área de un triángulo donde sus dimensiones
//base y altura se deben pedir al usuario que las digite.
//pedimos la base y la altura,combietiendo la entrada a numero de una cez con
//parseFloat
//let base=parseFloat(prompt("Ingrese la base del triangulo:"));
//let altura=parseFloat(prompt(""))

//Pedimos la base y la altura, convirtiendo la entrada a número de una vez
let base = parseFloat(prompt("--EJERCICIO 2: CALCULO DEL AREA DE UN TRIANGULO--\n\nIngrese la base del triángulo:"));
let altura = parseFloat(prompt("Ingrese la altura del triángulo:"));

//Aplicamos la fórmula matemática
let area = (base * altura) / 2;

//Mostramos el resultado al usuario
alert("El área del triángulo es: " + area);

//Realiza las operaciones de suma, resta, multiplicación, división, y módulo pidiéndole solo
//2 númerosal usuario

//Pedir los dos números al usuario
let num1 = parseFloat(prompt("-- EJERCICIO 3: OPERADORES ARITMÉTICOS --\n\nIngrese el primer número:"));
let num2 = parseFloat(prompt("Ingrese el segundo número:"));

//Realizar las 5 operaciones
let suma = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;
let modulo = num1 % num2;

//Mostrar todos los resultados juntos
alert(
  "Resultados para " + num1 + " y " + num2 + ":\n\n" +
  "➕ Suma: " + suma + "\n" +
  "➖ Resta: " + resta + "\n" +
  "✖️ Multiplicación: " + multiplicacion + "\n" +
  "➗ División: " + division + "\n" +
  "🔢 Módulo (Residuo): " + modulo
);

//Calcule el sueldo mensual de un trabajador ingresando el número de horas trabajadas en
//el mes y el valor tanto como de las horas normales de trabajo y las horas extras.

//Pedir todos los datos al usuario
let horasNormales = parseFloat(prompt("--EJERCICIO 4: CALCULO DE SUELDO--\n\nIngrese el número de horas NORMALES trabajadas:"));
let valorHoraNormal = parseFloat(prompt("Ingrese el valor de la hora NORMAL:"));

let horasExtras = parseFloat(prompt("Ingrese el número de horas EXTRAS trabajadas:"));
let valorHoraExtra = parseFloat(prompt("Ingrese el valor de la hora EXTRA:"));

//Calcular los subtotales de cada tipo de hora
let pagoHorasNormales = horasNormales * valorHoraNormal;
let pagoHorasExtras = horasExtras * valorHoraExtra;

// Sumar ambos valores para obtener el sueldo total
let sueldoTotal = pagoHorasNormales + pagoHorasExtras;

//Mostrar el desglose y resultado al usuario
alert(
  "-- RESUMEN DE PAGO --\n\n" +
  "Pago horas normales: $" + pagoHorasNormales + "\n" +
  "Pago horas extras: $" + pagoHorasExtras + "\n" +
  "------------------------\n" +
  "Sueldo total del mes: $" + sueldoTotal
);

//Digita el ingreso del precio de un producto y se debe calcular el IVA, mostrar cuanto es el
//IVA que se agrega, mostrar el precio del producto sin IVA y el total a pagar.
//Pedir el precio base del producto (sin IVA)
let precioSinIVA = parseFloat(prompt("-- EJERCICIO 5 CALCULO IVA --\n\nIngrese el precio del producto (sin IVA):"));

//Definir la tasa del IVA (por ejemplo, 19%)
let porcentajeIVA = 0.19; // 19% expresado en decimal

//Calcular el valor del IVA y el total
let valorIVA = precioSinIVA * porcentajeIVA;
let totalAPagar = precioSinIVA + valorIVA;

//Mostrar el desglose completo
alert(
  "--- DETALLE DE COMPRA ---\n\n" +
  "Precio sin IVA: $" + precioSinIVA.toFixed(2) + "\n" +
  "IVA agregado (19%): $" + valorIVA.toFixed(2) + "\n" +
  "------------------------\n" +
  "Total a pagar: $" + totalAPagar.toFixed(2)
);

//Calcule el porcentaje de alumnos y alumnas de un salón de clase, digitando el total de
//alumnos hombres y mujeres.

//Pedir la cantidad de hombres y mujeres
let hombres = parseInt(prompt("EJERCICIO 6 : PORCENTAJE DE ALUMNOS --\n\nIngrese la cantidad de hombres:"));
let mujeres = parseInt(prompt("Ingrese la cantidad de mujeres:"));

//Calcular el total de estudiantes
let totalEstudiantes = hombres + mujeres;

//Calcular los porcentajes
let porcentajeHombres = (hombres / totalEstudiantes) * 100;
let porcentajeMujeres = (mujeres / totalEstudiantes) * 100;

//Mostrar los resultados
alert(
  "--- ESTADÍSTICAS DEL SALÓN ---\n\n" +
  "Total de estudiantes: " + totalEstudiantes + "\n" +
  "Hombres: " + porcentajeHombres.toFixed(1) + "%\n" +
  "Mujeres: " + porcentajeMujeres.toFixed(1) + "%"
);

//Calcule el promedio de 3 notas de un alumno,elrango de cada nota es del 1 al 5.
//Pedir las 3 notas
let nota1 = parseFloat(prompt("-- EJERCICIO 7: PROMEDIO DE NOTAS --\n\n Ingrese la primera nota (1 a 5):"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota (1 a 5):"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota (1 a 5):"));

//Validar que todas las notas estén en el rango de 1 a 5
if (
  nota1 >= 1 && nota1 <= 5 &&
  nota2 >= 1 && nota2 <= 5 &&
  nota3 >= 1 && nota3 <= 5
) {
  //Si son válidas, calcular el promedio
  let promedio = (nota1 + nota2 + nota3) / 3;

  //Mostrar el resultado formateado a 2 decimales
  alert("El promedio del alumno es: " + promedio.toFixed(2));
} else {
  //Si alguna nota es inválida, mostrar un mensaje de error
  alert("Error: Todas las notas deben estar entre 1 y 5.");
}