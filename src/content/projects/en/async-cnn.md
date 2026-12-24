---
order: 2
title: Async CNN
headline: Training one neural network with several workers, without making any of them wait.
summary: A parameter server and its workers, written with PyTorch and Python sockets. Gradients that arrive late count for less.
figure: staleness
kind: Academic project, with one classmate
stack: [Python, PyTorch, asyncio, Docker, CUDA]
repos:
  - label: SanMar2001/Async_CNN
    url: https://github.com/SanMar2001/Async_CNN
  - label: Earlier version, SanMar2001/CNN_CIFAR10_CUDA_Docker
    url: https://github.com/SanMar2001/CNN_CIFAR10_CUDA_Docker
---

## The problem

Our first version split the training between up to four Docker containers. Each one computed gradients, and a central server waited for all of them before updating the model. The slowest worker set the pace.

In the second version the server updates the model as soon as any gradient arrives. That removes the wait but creates a new problem: while a worker was computing, others may have changed the model. Its gradient is now out of date, or *stale*.

## Making late gradients count less

The server numbers every version of the model. A worker sends its gradient along with the version it started from, and the difference between that and the current version is the staleness. The server divides the learning rate by one plus that number, following [a published approach to staleness-aware training](https://arxiv.org/abs/1511.05950).

```python
staleness = max(0, self.model_version - worker_version)
async_lr = self.base_lr / (1.0 + self.alpha * staleness)
```

A lock makes sure only one gradient is applied at a time.

## What happened

- With CIFAR-10, accuracy went above 40%. That was enough to show the method learned, but it is not a strong result.
- Momentum hurt. Our first version used 0.8 to 0.9. In the asynchronous one, even 0.1 lowered the final accuracy, so we set it to zero.
- Moving to larger images hit the limit of our hardware. ImageNet froze the machine, so we changed to Food-101. Each epoch still took 40 to 50 minutes on an RTX 3060, because all the workers shared one GPU.

The lesson was that several containers on one GPU can test the algorithm, but not the speed. To measure that, each worker needs its own hardware.

## What I would change

- Record the accuracy and time of every run, next to a synchronous version with the same settings.
- Replace `pickle` for the messages. It can execute code when it loads data, so it is only safe between machines you trust.
