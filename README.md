# TypeScript Practice Lab 1

**Course:** Développement Web – DLA2-S4 (2025/2026)  
**Technology:** TypeScript / Node.js

## Description

A series of hands-on TypeScript exercises covering the fundamentals of the language: basic types, classes, interfaces, enums, generics, and modules.

## Exercises

| Exercise | File(s) | Description |
|----------|---------|-------------|
| Ex 1 | `basic-types.ts` | Installation & configuration – TypeScript setup with `tsconfig.json` |
| Ex 2 | `mainExo2.ts` | TypeScript basics – variables, functions, and the `Etudiant` class |
| Ex 3 | `mainExo3.ts` | Product management – interface `Produit`, class `Magasin`, stock filtering |
| Ex 4 | `mainExo4.ts` | Teacher management – enum `Specialité`, generics with `GestionProfesseur<T>` |
| Ex 5 | `mainExo5.ts`, `produit.ts`, `gestionProduits.ts` | Products module – modular architecture with import/export |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (includes npm)
- TypeScript installed globally:

```bash
npm install -g typescript
```

### Setup

```bash
npm install
```

### Compile & Run

Compile a TypeScript file to JavaScript:

```bash
tsc <filename>.ts
```

Run the compiled JavaScript:

```bash
node <filename>.js
```

**Example:**

```bash
tsc mainExo2.ts
node mainExo2.js
```

> You can also compile all files at once using the `tsconfig.json` configuration:
> ```bash
> tsc
> ```

## Project Structure

```
TS practice lab 1/
├── basic-types.ts         # Exercise 1 – Basic types
├── mainExo2.ts            # Exercise 2 – Classes & variables
├── mainExo3.ts            # Exercise 3 – Product management
├── mainExo4.ts            # Exercise 4 – Enums & generics
├── mainExo5.ts            # Exercise 5 – Entry point for module exercise
├── produit.ts             # Exercise 5 – Produit class module
├── gestionProduits.ts     # Exercise 5 – GestionProduits module
├── tsconfig.json          # TypeScript compiler configuration
└── package.json           # Node.js project configuration
```
