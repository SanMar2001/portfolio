---
order: 3
title: RISC-V
headline: An assembler that turns text into 32-bit instructions, and a processor drawn to run them.
summary: The assembler is written in plain Python. The processor is built from registers, multiplexers and memories in a circuit simulator.
figure: instruction
kind: Academic project
stack: [Python, RISC-V assembly, Digital circuit simulator]
repos:
  - label: Assembler, SanMar2001/RISCV-I-Assembler
    url: https://github.com/SanMar2001/RISCV-I-Assembler
  - label: Processor, SanMar2001/RISCV-I-Digital
    url: https://github.com/SanMar2001/RISCV-I-Digital
---

## The problem

I wanted to follow a program all the way down: from a line of assembly, to the 32 bits that represent it, to the circuit that reads those bits. So the project has two halves that share one format.

## The assembler

It reads a program, recognizes each instruction, expands shortcuts such as `mv` and `ret`, and packs the fields into 32 bits. Each instruction type puts its fields in different places. The figure above shows two of them.

It writes two files: a listing for people, with addresses and binary, and a memory image that the simulator can load.

## The processor

The circuit is divided into the parts you would find in a textbook: program counter, instruction memory, decoder, 32 registers, arithmetic unit, branch unit and data memory. A control unit reads each instruction and decides which of them take part.

## Checking it against another assembler

While preparing this page, the output was compared with LLVM's, instruction by instruction. The comparison found three mistakes that had gone unnoticed:

- RISC-V stores the *distance* to a branch's destination, and the assembler stored its *address*. A branch meant for address 84 landed on 136.
- The `j` shortcut was skipped without a warning.
- `srai`, a shift that keeps the sign, was written as `srli`, which does not.

All three are fixed. Label addresses are now resolved after reading the whole file, and an unknown instruction stops the assembler. A test program with 51 instructions, covering every type it supports, matches LLVM exactly. That comparison now runs as an automated test.

## What I would change

- Reject unknown register names. A misspelled register can still go unnoticed.
- Run the assembled program on the circuit as a test too. So far the comparison covers the assembler, not the processor.
