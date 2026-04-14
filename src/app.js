// import connectDatabase from "./utils/database.js"; - importar 1 elemento

// import * as database from "./utils/database.js"; importar tudo e guardar dentro de "database"

import { connectDatabase, disconnectDatabase } from "./utils/database.js";
import { key } from "./utils/api.js";

await connectDatabase("PostGresSQL");
await disconnectDatabase();
console.log(key);
