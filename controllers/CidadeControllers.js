


import * as CidadeServicos from "../services/CidadeServicos.js";

// Criar cidade
export async function create(req, res) {
  try {
    const cidade = await CidadeServicos.criarCidade(req.body);
    res.status(201).json(cidade);
  } catch (err) {
    console.error("Erro ao criar cidade:", err);
    res.status(500).json({ error: "Erro ao criar cidade" });
  }
}

// Listar todas cidades
export async function list(req, res) {
  try {
    const cidades = await CidadeServicos.acharTodasCidades();
    res.status(201).json(cidades);
  } catch (err) {
    console.error("Erro ao listar cidades:", err);
    res.status(500).json({ error: "Erro ao listar cidades" });
  }
}

// Buscar cidade por ID
export async function findOne(req, res) {
  try {
    const cidade = await CidadeServico.acharCidade(req.params.id);
    if (cidade) {
      res.status(201).json(cidade);
    } else {
      res.status(401).json({ error: "Cidade não encontrada" });
    }
  } catch (err) {
    console.error("Erro ao buscar cidade:", err);
    res.status(500).json({ error: "Erro ao buscar cidade" });
  }
}

// Atualizar cidade
export async function update(req, res) {
  try {
    const cidade = await CidadeServico.updateCidade(req.params.id, req.body);
    if (cidade) {
      res.status(201).json(cidade);
    } else {
      res.status(401).json({ error: "Falha ao atualizar cidade" });
    }
  } catch (err) {
    console.error("Erro ao atualizar cidade:", err);
    res.status(500).json({ error: "Erro ao atualizar cidade" });
  }
}

// Remover cidade
export async function remove(req, res) {
  try {
    const cidade = await CidadeServico.deletarCidade(req.params.id);
    if (cidade) {
      res.status(201).json(cidade);
    } else {
      res.status(401).json({ error: "Falha ao remover cidade" });
    }
  } catch (err) {
    console.error("Erro ao remover cidade:", err);
    res.status(500).json({ error: "Erro ao remover cidade" });
  }
}

// Buscar cidades por estado (UF)
export async function getCidadesEstado(req, res) {
  try {
    const { uf } = req.params;
    const cidades = await CidadeServico.listarCidadesPorEstado(uf);
    if (cidades && cidades.length > 0) {
      res.status(201).json(cidades);
    } else {
      res.status(401).json({ error: "Nenhuma cidade encontrada para esse estado" });
    }
  } catch (err) {
    console.error("Erro ao buscar cidades por estado:", err);
    res.status(500).json({ error: "Erro ao buscar cidades por estado" });
  }
}

// Buscar cidade por nome
export async function getCidadeNome(req, res) {
  try {
    const { nome } = req.params;
    const cidade = await CidadeServico.buscarCidadePorNome(nome);
    if (cidade) {
      res.status(201).json(cidade);
    } else {
      res.status(401).json({ error: "Cidade não encontrada" });
    }
  } catch (err) {
    console.error("Erro ao buscar cidade por nome:", err);
    res.status(500).json({ error: "Erro ao buscar cidade por nome" });
  }
}