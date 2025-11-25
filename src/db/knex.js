// src/db/knex.js (Usando sintaxe ES Modules: import/export)

import knex from 'knex';

// Carrega as configurações de desenvolvimento do knexfile
// O knexfile usa 'mysql2', que já está configurado no modo ES Module.
import knexfile from '../../knexfile.js'; 

const config = knexfile.development;

const db = knex(config);

// Exporta a instância Knex usando export default
// Isso corresponde ao 'import knex from ...' em server.js
export default db;