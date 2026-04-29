import { pool } from "../db/db.js";

// Função para buscar Data e hora atual
function getDate() {
    const now = new Date();
    return now.toISOString().slice(0, 19).replace('T', ' ');
}

// Buscar categoria pelo nome
async function obterCategoriaId(categoria) {
    const [categoriaResult] = await pool.execute(
        'SELECT id FROM categoria WHERE LOWER(nome_categoria) = LOWER(?)',
        [categoria]
    );

    if (categoriaResult.length === 0) {
        throw new Error(`Categoria '${categoria}' não encontrada`);
    }

    return categoriaResult[0].id;
}

// Buscar conta pelo nome e user_id
async function obterContaId(conta, user_id) {
    const [contaResult] = await pool.execute(
        'SELECT id FROM contas WHERE LOWER(nome) = LOWER(?) AND user_id = ?',
        [conta, user_id]
    );

    if (contaResult.length === 0) {
        throw new Error(`Conta '${conta}' não encontrada`);
    }

    return contaResult[0].id;
}

// Inserir transação no banco
async function inserirTransacao(user_id, conta_id, categoria_id, descricao, valor, tipo_pagamento) {
    const [result] = await pool.execute(
        'INSERT INTO transacoes (user_id, conta_id, categoria_id, descricao, valor, tipo_pagamento, data_transacao) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [user_id, conta_id, categoria_id, descricao || '', valor, tipo_pagamento, getDate()]
    );

    return result.insertId;
}

// Função principal: cadastrar transação a partir dos dados da IA
export async function cadastrarTransacaoFromIAData(user_id, iaData) {
    try {
        // Validar estrutura básica
        if (!iaData || !iaData.data) {
            throw new Error("Estrutura inválida: iaData deve conter campo 'data'");
        }

        const { valor, categoria, descricao, forma_pagamento, conta } = iaData.data;

        // Validar campos obrigatórios
        if (!valor) {
            throw new Error("Valor é obrigatório");
        }
        if (!categoria) {
            throw new Error("Categoria é obrigatória");
        }
        if (!forma_pagamento) {
            throw new Error("Forma de pagamento é obrigatória");
        }
        if (!conta) {
            throw new Error("Conta é obrigatória");
        }

        // Obter IDs
        const categoria_id = await obterCategoriaId(categoria);
        const conta_id = await obterContaId(conta, user_id);

        // Inserir transação
        const transactionId = await inserirTransacao(
            user_id,
            conta_id,
            categoria_id,
            descricao,
            valor,
            forma_pagamento
        );

        return {
            success: true,
            transactionId,
            message: 'Transação criada com sucesso!'
        };

    } catch (error) {
        throw new Error(`Erro ao cadastrar transação: ${error.message}`);
    }
}

// Função auxiliar: validar dados da IA antes de processar
export function validarDadosIA(iaData) {
    if (!iaData) {
        throw new Error("iaData não pode estar vazia");
    }

    if (!iaData.data) {
        throw new Error("iaData deve conter campo 'data'");
    }

    const { valor, categoria, forma_pagamento, conta } = iaData.data;

    const erros = [];

    if (!valor) erros.push("valor");
    if (!categoria) erros.push("categoria");
    if (!forma_pagamento) erros.push("forma_pagamento");
    if (!conta) erros.push("conta");

    if (erros.length > 0) {
        throw new Error(`Campos obrigatórios faltando: ${erros.join(", ")}`);
    }

    return true;
}
