const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// --- Banco de Dados Interno (Em Memória) ---
const users = [
    { id: 1, username: 'admin', password: 'admin123', created_at: new Date().toISOString() }
];

// Gerar 199 usuários adicionais
for (let i = 1; i <= 199; i++) {
    users.push({
        id: i + 1,
        username: `user${i}`,
        password: `pass${i}`,
        created_at: new Date().toISOString()
    });
}

console.log('Banco de dados interno com 200 usuários configurado.');

// --- Rotas da API ---

// Rota de Login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Usuário e senha são obrigatórios.' });
    }

    // Procurar o usuário na lista interna
    const user = users.find(u => u.username === username);

    if (!user) {
        return res.status(401).json({ success: false, message: 'Credenciais inválidas.' });
    }

    // Verificar a senha (sem criptografia, pois é um sistema interno de teste)
    if (user.password === password) {
        res.json({ success: true, message: 'Login bem-sucedido!' });
    } else {
        res.status(401).json({ success: false, message: 'Credenciais inválidas.' });
    }
});

// Rota para buscar todos os usuários
app.get('/api/users', (req, res) => {
    // Retorna uma versão simplificada dos usuários (sem a senha)
    const userList = users.map(u => ({
        id: u.id,
        username: u.username,
        created_at: u.created_at
    }));
    res.json(userList);
});


// --- Inicialização do Servidor (pronto para Vercel) ---
// A Vercel gerencia o servidor, então não precisamos do app.listen.
// Apenas exportamos o app para que a Vercel possa usá-lo.
module.exports = app;