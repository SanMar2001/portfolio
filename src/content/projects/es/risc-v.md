---
order: 3
title: RISC-V
headline: Un ensamblador que convierte texto en instrucciones de 32 bits, y un procesador dibujado para ejecutarlas.
summary: El ensamblador está escrito en Python puro. El procesador está armado con registros, multiplexores y memorias en un simulador de circuitos.
figure: instruction
kind: Proyecto académico
stack: [Python, ensamblador RISC-V, simulador de circuitos Digital]
repos:
  - label: Ensamblador, SanMar2001/RISCV-I-Assembler
    url: https://github.com/SanMar2001/RISCV-I-Assembler
  - label: Procesador, SanMar2001/RISCV-I-Digital
    url: https://github.com/SanMar2001/RISCV-I-Digital
---

## El problema

Quería seguir un programa hasta el fondo: de una línea de ensamblador a los 32 bits que la representan, y de ahí al circuito que lee esos bits. Por eso el proyecto tiene dos mitades que comparten un formato.

## El ensamblador

Lee un programa, reconoce cada instrucción, expande atajos como `mv` y `ret`, y empaqueta los campos en 32 bits. Cada tipo de instrucción ubica sus campos en lugares distintos. La figura de arriba muestra dos.

Escribe dos archivos: un listado para las personas, con direcciones y binario, y una imagen de memoria que el simulador puede cargar.

## El procesador

El circuito está dividido en las partes que aparecen en un libro de texto: contador de programa, memoria de instrucciones, decodificador, 32 registros, unidad aritmética, unidad de saltos y memoria de datos. Una unidad de control lee cada instrucción y decide cuáles participan.

## Compararlo con otro ensamblador

Al preparar esta página, se comparó la salida con la de LLVM, instrucción por instrucción. La comparación encontró tres errores que habían pasado inadvertidos:

- RISC-V guarda la *distancia* al destino de un salto, y el ensamblador guardaba su *dirección*. Un salto hacia la dirección 84 terminaba en la 136.
- El atajo `j` se omitía sin avisar.
- `srai`, un desplazamiento que conserva el signo, se escribía como `srli`, que no lo conserva.

Los tres están corregidos. Las direcciones de las etiquetas ahora se resuelven después de leer todo el archivo, y una instrucción desconocida detiene el ensamblador. Un programa de prueba con 51 instrucciones, que cubre todos los tipos que soporta, coincide exactamente con LLVM. Esa comparación ahora corre como prueba automática.

## Qué cambiaría

- Rechazar nombres de registros desconocidos. Un registro mal escrito todavía puede pasar sin que se note.
- Ejecutar también el programa ensamblado en el circuito como prueba. Hasta ahora la comparación cubre el ensamblador, no el procesador.
