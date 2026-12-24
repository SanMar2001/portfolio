---
order: 1
title: MoneyAssistant
headline: Una app de finanzas personales donde la IA puede sugerir un registro, pero solo la persona puede guardarlo.
summary: Cuentas, presupuestos, pagos recurrentes y un asistente que responde preguntas sobre tu dinero. El modelo de lenguaje corre en tu propio computador.
figure: confirm
kind: Proyecto personal
stack: [Python, FastAPI, PostgreSQL, SQLAlchemy, Next.js, TypeScript, Qwen 3.5 en local]
repos:
  - label: SanMar2001/MoneyAssistant
    url: https://github.com/SanMar2001/MoneyAssistant
---

## El problema

Escribir "almuerzo, 48.500, de mi cuenta diaria" es más fácil que llenar un formulario. Pero un modelo de lenguaje se equivoca, y un error en un registro financiero es difícil de notar después. Quería esa comodidad sin darle al modelo el control de los datos.

## El modelo propone, el backend decide

El asistente nunca toca la base de datos ni escribe SQL. Solo puede llamar a una lista corta de funciones, y el backend revisa cada argumento como si viniera de un desconocido.

Cuando quiere registrar algo, crea una propuesta. La propuesta pertenece a una persona, vence a los diez minutos y sirve una sola vez. Guardarla requiere otra solicitud, que se envía cuando la persona presiona **Confirmar**. En ese momento el backend vuelve a revisar todo.

Una regla surgió de cómo fallan los modelos con los números: si el monto propuesto es 1.000 o 1.000.000 de veces menor que una cifra que escribió la persona, el backend lo rechaza. No intenta adivinar el correcto.

## Dinero sin sorpresas de redondeo

Los montos se guardan como decimales de precisión fija y viajan como texto, así que nunca pasan por aritmética de punto flotante. Los saldos y el avance de los presupuestos se calculan cada vez a partir de los movimientos. No hay una segunda copia de un total que pueda desajustarse.

![Pantalla de inicio con datos de ejemplo: balance neto, ingresos y gastos de diciembre de 2026, comparación con noviembre y totales por categoría.](../../../assets/summary-es.png)

## Los datos de cada persona, separados

Cada consulta se limita a la persona que inició sesión. Si alguien pide un registro de otra cuenta, la respuesta es la misma que si no existiera. El navegador nunca ve el token de acceso: el servidor de Next.js lo guarda en una cookie que los scripts de la página no pueden leer.

## Cómo trabajé

Lo construí con Claude como agente de programación. Las decisiones de diseño están escritas en 13 registros, con las alternativas que se consideraron. El proyecto tiene 589 pruebas automáticas, y las del backend corren contra una base de datos PostgreSQL real.

## Qué cambiaría

- La calidad del asistente depende de un modelo de 9 mil millones de parámetros. A veces responde en español cuando le escriben en inglés.
- Todavía no permite exportar los datos, algo que debería tener una app que guarda tus finanzas.
- Está pensado para correr en local. Antes de ponerlo en internet, revisaría otra vez su configuración de seguridad.
