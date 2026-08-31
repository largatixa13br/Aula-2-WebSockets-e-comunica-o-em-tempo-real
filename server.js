const WebSocket = require('ws');

const PORT = 8081;

// Cria o servidor WebSocket
const wss = new WebSocket.Server({ port: PORT });

// Quando um usuário se conecta
wss.on('connection', (ws) => {
    console.log('Novo usuário conectado!');

    // Envia uma mensagem de aviso para todos
    enviarParaTodos({
        tipo: 'sistema',
        mensagem: 'Um novo usuário entrou no chat.'
    });

    // Quando o servidor recebe uma mensagem
    ws.on('message', (data) => {
        try {
            const dados = JSON.parse(data.toString());

            console.log(`Mensagem recebida de ${dados.nome}: ${dados.mensagem}`);

            // Envia a mensagem para todos os usuários
            enviarParaTodos({
                tipo: 'mensagem',
                nome: dados.nome,
                mensagem: dados.mensagem
            });

        } catch (erro) {
            console.error('Erro ao processar mensagem:', erro);
        }
    });

    // Quando um usuário se desconecta
    ws.on('close', () => {
        console.log('Usuário desconectado.');

        enviarParaTodos({
            tipo: 'sistema',
            mensagem: 'Um usuário saiu do chat.'
        });
    });

    // Caso ocorra algum erro
    ws.on('error', (erro) => {
        console.error('Erro no WebSocket:', erro);
    });
});

// Função para enviar uma mensagem para todos os usuários conectados
function enviarParaTodos(dados) {
    const mensagem = JSON.stringify(dados);

    wss.clients.forEach((cliente) => {
        if (cliente.readyState === WebSocket.OPEN) {
            cliente.send(mensagem);
        }
    });
}

console.log(`Servidor WebSocket rodando na porta ${PORT}`);
console.log(`Endereço: ws://localhost:${PORT}`);
