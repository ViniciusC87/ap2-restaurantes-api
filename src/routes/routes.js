// src/routes/routes.js 

import express from 'express';

// Importações dos Controllers
import authController from '../controllers/authController.js'; 
import restauranteController from '../controllers/restauranteController.js';
import pedidoController from '../controllers/pedidoController.js';

// CAMINHO FINAL CORRIGIDO: Assumindo que o auth.js está AGORA em src/middlewares/auth.js
import authMiddleware from '../middlewares/auth.js'; 


const router = express.Router();

// --- Rotas de Autenticação ---
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// --- Rotas de Restaurantes ---
// Esta rota requer autenticação (uso do middleware)
router.get('/restaurantes', restauranteController.list);
router.post('/restaurantes', authMiddleware, restauranteController.create); 

// --- Rotas de Pedidos ---
// router.post('/pedidos', authMiddleware, pedidoController.create); 

export default router;