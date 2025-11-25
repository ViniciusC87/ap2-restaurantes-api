// knexfile.js (Conteúdo Final e Corrigido)

import 'dotenv/config'; 

// O objeto de configuração é exportado por default
export default {

  development: {
    client: 'mysql2', 
    
    connection: {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT, 
      user: process.env.DB_USER, 
      password: process.env.DB_PASSWORD, 
      database: process.env.DB_NAME 
    },
    
    // CAMINHO CORRIGIDO: Agora aponta para a pasta 'migrations' na raiz do projeto AP2
    migrations: {
      directory: './migrations' 
    },
    
    seeds: {
        directory: './src/db/seeds'
    },
    
    useNullAsDefault: true 
  },
};