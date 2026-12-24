---
order: 2
title: Async CNN
headline: Entrenar una red neuronal con varios workers, sin que ninguno tenga que esperar.
summary: Un servidor de parámetros y sus workers, escritos con PyTorch y sockets de Python. Los gradientes que llegan tarde cuentan menos.
figure: staleness
kind: Proyecto académico, en pareja
stack: [Python, PyTorch, asyncio, Docker, CUDA]
repos:
  - label: SanMar2001/Async_CNN
    url: https://github.com/SanMar2001/Async_CNN
  - label: Versión anterior, SanMar2001/CNN_CIFAR10_CUDA_Docker
    url: https://github.com/SanMar2001/CNN_CIFAR10_CUDA_Docker
---

## El problema

Nuestra primera versión repartía el entrenamiento entre hasta cuatro contenedores de Docker. Cada uno calculaba gradientes, y un servidor central los esperaba a todos antes de actualizar el modelo. El worker más lento marcaba el ritmo.

En la segunda versión, el servidor actualiza el modelo apenas llega un gradiente. Eso elimina la espera, pero crea otro problema: mientras un worker calculaba, otros pudieron cambiar el modelo. Su gradiente llega desactualizado. A ese desfase se le llama *staleness*.

## Que los gradientes tardíos cuenten menos

El servidor numera cada versión del modelo. Un worker envía su gradiente junto con la versión de la que partió, y la diferencia con la versión actual es el desfase. El servidor divide la tasa de aprendizaje entre uno más ese número, siguiendo [un método publicado para tratar el desfase](https://arxiv.org/abs/1511.05950).

```python
staleness = max(0, self.model_version - worker_version)
async_lr = self.base_lr / (1.0 + self.alpha * staleness)
```

Un bloqueo garantiza que se aplique un solo gradiente a la vez.

## Qué pasó

- Con CIFAR-10, la precisión superó el 40 %. Bastó para mostrar que el método aprendía, pero no es un resultado fuerte.
- El momentum perjudicaba. La primera versión usaba de 0,8 a 0,9. En la asíncrona, incluso 0,1 bajaba la precisión final, así que lo dejamos en cero.
- Pasar a imágenes más grandes chocó con el límite de nuestro equipo. ImageNet bloqueaba la máquina, así que cambiamos a Food-101. Aun así, cada época tardaba entre 40 y 50 minutos en una RTX 3060, porque todos los workers compartían una GPU.

La lección fue que varios contenedores en una sola GPU sirven para probar el algoritmo, pero no la velocidad. Para medirla, cada worker necesita su propio hardware.

## Qué cambiaría

- Registrar la precisión y el tiempo de cada ejecución, junto a una versión síncrona con la misma configuración.
- Reemplazar `pickle` en los mensajes. Puede ejecutar código al cargar datos, así que solo es seguro entre máquinas de confianza.
