// Objeto para armazenar histórico de mensagens em memória
const memoria = {};

// Armazena até 20 mensagens, 10 do usuario e 10 do bot
const maxMensagem = 10;

// Objeto Memoria: fornece métodos para gerenciar histórico de conversas
export const Memoria = {
    // Adicionar nova mensagem ao histórico
    addMessage(userID, role, content) {
        // Se é a primeira mensagem deste usuário, criar array vazio
        if(!memoria[userID]) memoria[userID] = [];
        
        // Adicionar mensagem ao final do array
        memoria[userID].push({ role, content })

        // Se ultrapassar limite máximo, remover mensagens antigas
        if(memoria[userID].length > maxMensagem * 2) {
            memoria[userID] = memoria[userID].slice(-maxMensagem * 2);
        }
    },

    // Obter histórico completo de um usuário
    getHistorico(userID) {
        // Se usuário não existe, retornar array vazio
        return memoria[userID] || [];
    },

    // Limpar histórico de um usuário
    limparHistorico(userID) {
        memoria[userID] = []
    }
}