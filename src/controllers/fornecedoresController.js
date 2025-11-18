import fs from 'fs';

const file = 'database/fornecedores.json';

function load() {
  return JSON.parse(fs.readFileSync(file));
}

function save(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

export const getAll = (req, res) => {
  res.json(load());
};

export const createOne = (req, res) => {
  const data = load();
  const novo = { id: Date.now(), ...req.body };
  data.push(novo);
  save(data);
  res.json(novo);
};

export const updateOne = (req, res) => {
  const data = load();
  const id = Number(req.params.id);
  const index = data.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({erro:"Não encontrado"});
  data[index] = { ...data[index], ...req.body };
  save(data);
  res.json(data[index]);
};

export const deleteOne = (req, res) => {
  const data = load();
  const id = Number(req.params.id);
  const novo = data.filter(i => i.id !== id);
  save(novo);
  res.json({mensagem:"Removido"});
};
