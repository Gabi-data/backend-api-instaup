import express from 'express';
import userRoutes from './routes/users.js';
import cors from 'cors';

const PORT = 8800;
const app = express();

app.use(express.json());
app.use(cors());
app.use('/', userRoutes);

const server = app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Porta ${PORT} ocupada. Aguardando liberação...`);
    setTimeout(() => {
      server.close();
      app.listen(PORT, () => {
        console.log(`Servidor reiniciado na porta ${PORT}`);
      });
    }, 2000); // espera 2s e tenta novamente
  } else {
    console.error('Erro inesperado:', err);
    process.exit(1);
  }
});