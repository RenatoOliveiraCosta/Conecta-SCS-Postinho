var express = require('express');
var app = express();

app.use(express.json());

// request (requisição) - response (responde)
// request (frontend) - response (backend)

let usuarios = [];
 
app.get('/api/saude', (req, res) => {
    res.json({ status: 'OK', mensagem: 'Servidor de Saude SCS Online' });
});

app.listen(3003, () =>{
    console.log("Servidor rodando em http://localhost:3003")
})