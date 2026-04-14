# Padrão ECMAScript(ESM)

- Assíncrono por padrão
- Suportado nativamente em navegadores
- Sintaxe: "import" e "export"
- Carregamento estático(Análise estática)

## Diferenças entre extensões .js / .mjs / .cjs (apenas organização visual)

- .mjs: Sempre tratado como ECMAScript module(ESM), deixar claro que será um arquivo de exportação ESM

- .cjs: Sempre tratado como CommonJS(CJS), deixar clarto que será arquivo de exportação CJS

- .js: Pode ser CJS ou ESM porém é
  tratado como CommonJS(CJS) por padrão, para ser tratado como ESM é necessário definir `"type": "module"` no `package.json`

## Sintaxes

### Export default (1 elemento)

`export default connectDatabase;`

### Export (1+ elementos)

`export { connectDatabase, disconnectDatabase };`

### Import (1 elemento)

`import connectDatabase from "./utils/database.js";`

### Destructuring (elementos específicos)

`import { connectDatabase, disconnectDatabase } from "./utils/database.js";`

### Import all (Todos os elementos, ficam salvos em database)

`import * as database from "./utils/database.js";`

## Documentação ECMAScript(ESM)

> [Documentação](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules)
