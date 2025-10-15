const express = require('express');
const router = express.Router(); // Roteador do Express
const store = require('../data/store');

const DATA_FILE = 'livros.json';

function loadLivros() {
    const data = store.readJson(DATA_FILE);
    return Array.isArray(data) ? data : [];
}

function saveLivros(livros) {
    store.writeJson(DATA_FILE, livros);
}

router.get('/', (req, res) => {
    const { titulo, categoria } = req.query;
    let resultados = loadLivros();

    if (titulo) {
        resultados = resultados.filter(l =>
            l.titulo.toLowerCase().includes(titulo.toLowerCase())
        );
    }

    if (categoria) {
        resultados = resultados.filter(l =>
            l.categoria.toLowerCase() === categoria.toLowerCase()
        );
    }

    res.status(200).json(resultados);
});

router.post('/', (req, res) => {
    const { titulo, autor, categoria, ano } = req.body;

    if (!titulo || !autor || !categoria || !ano) {
        return res.status(400).json({ erro: 'Preencha todos os campos' });
    }

    const livros = loadLivros();
    const novoId = livros.length > 0 ? Math.max(...livros.map(l => l.id)) + 1 : 1;
    const novoLivro = { id: novoId, titulo, autor, categoria, ano };

    livros.push(novoLivro);
    saveLivros(livros);

    res.status(201).json({ mensagem: 'Livro adicionado', data: novoLivro });
});

router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const livros = loadLivros();
    const livro = livros.find(l => l.id === id);

    if (!livro) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    res.status(200).json(livro);
});

router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { titulo, autor, categoria, ano } = req.body;

    if (!titulo || !autor || !categoria || !ano) {
        return res.status(400).json({ erro: 'Preencha todos os campos' });
    }

    const livros = loadLivros();
    const index = livros.findIndex(l => l.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    livros[index] = { id, titulo, autor, categoria, ano };
    saveLivros(livros);

    res.status(200).json({ mensagem: 'Atualizado com sucesso', data: livros[index] });
});

router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const livros = loadLivros();
    const index = livros.findIndex(l => l.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    const removido = livros.splice(index, 1)[0];
    saveLivros(livros);

    res.status(200).json({ mensagem: 'Livro removido', data: removido });
});

router.get('/categoria/:categoria', (req, res) => {
    const categoria = req.params.categoria;
    const livros = loadLivros();
    const filtrados = livros.filter(l =>
        l.categoria.toLowerCase() === categoria.toLowerCase()
    );

    res.status(200).json(filtrados);
});

module.exports = router;