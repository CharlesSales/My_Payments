import express from 'express'
import dotenv from 'dotenv'
import routerCliente from './routes/cliente.js';
import routerLogin from './routes/login.js';
import routerFormaPagamento from './routes/formaPagamento.js';
import routerCategoria from './routes/categoria.js';
import routerContas from './routes/contas.js';
import routerTransacoes from './routes/transacoes.js';
import routerRelatorio from './routes/relatorio.js';
import routerChat from './routes/chat.js';

dotenv.config()

const app = express();
const porta = process.env.BACKEND_PORT

app.use(express.json({limit: '16mb'}))
app.use(express.urlencoded({limit: '16mb', extended: true}))

// Configurar encoding UTF-8
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  next()
})

app.use('/api', routerCliente);
app.use('/api', routerLogin);
app.use('/api', routerFormaPagamento);
app.use('/api', routerCategoria);
app.use('/api', routerContas);
app.use('/api', routerTransacoes);
app.use('/api', routerRelatorio);
app.use('/api', routerChat);


app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`)
});