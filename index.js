// index.js
// Onde tudo começa!

require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');

// 1. Habilitar CORS para que o freeCodeCamp possa testar seu projeto
app.use(cors({ optionsSuccessStatus: 200 }));

// 2. Configuração para confiar em proxies (Essencial para pegar o IP correto em serviços como Replit/Render)
app.set('trust proxy', true);

// 3. Servir arquivos estáticos (CSS/HTML da pasta public)
app.use(express.static('public'));

// 4. Rota para a página inicial (index.html)
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

/**
 * 5. O DESAFIO: Rota /api/whoami
 * É aqui que a mágica acontece para os testes 2, 3 e 4.
 */
app.get('/api/whoami', (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.get('accept-language'),
    software: req.get('user-agent')
  });
});

// 6. Iniciar o servidor
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`O microserviço está rodando na porta ${port}`);
});