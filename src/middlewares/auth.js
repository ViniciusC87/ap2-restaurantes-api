// src/db/middlewares/auth.js (Usando sintaxe ES Modules: import/export)

import jwt from 'jsonwebtoken';

// Acessa a chave secreta diretamente de process.env
const JWT_SECRET = process.env.JWT_SECRET;

/**
 * Middleware para verificar a validade do token JWT
 */
const authMiddleware = (req, res, next) => {
    // 1. Obter o cabeçalho de autorização
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ 
            error: 'Acesso negado. Token não fornecido.' 
        });
    }

    // O token geralmente vem no formato "Bearer [token]"
    const parts = authHeader.split(' ');

    if (parts.length !== 2) {
        return res.status(401).json({ 
            error: 'Token mal formatado.' 
        });
    }

    const [scheme, token] = parts;

    if (!/^Bearer$/i.test(scheme)) {
        return res.status(401).json({ 
            error: 'Token sem o prefixo Bearer.' 
        });
    }

    // 2. Verificar o token
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            // Se houver erro, pode ser token expirado ou inválido
            return res.status(401).json({ 
                error: 'Token inválido ou expirado.' 
            });
        }

        // 3. Anexar o ID do usuário ao objeto req
        req.usuario_id = decoded.id; 

        // 4. Continuar para a próxima função (controller)
        return next();
    });
};

export default authMiddleware; // Exportação padrão para ES Module