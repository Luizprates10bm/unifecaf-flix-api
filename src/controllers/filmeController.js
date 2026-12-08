const filmeModel = require('../models/filmeModel');

const listarFilmes = async (req, res) => {
    try {
        const filmes = await filmeModel.selectAllFilmes();

        if (filmes && filmes.length > 0) {
            return res.status(200).json({
                status: 200,
                quantidade: filmes.length,
                filmes: filmes
            });
        } else {
            return res.status(404).json({ status: 404, message: 'Nenhum filme encontrado.' });
        }
    } catch (error) {
        return res.status(500).json({ status: 500, message: 'Erro interno no servidor.' });
    }
};

const buscarFilmePorId = async (req, res) => {
    const { id } = req.params;

    if (!id || isNaN(id)) {
        return res.status(400).json({ status: 400, message: 'O ID informado é inválido.' });
    }

    try {
        const filme = await filmeModel.selectFilmeById(id);

        if (filme) {
            return res.status(200).json({ status: 200, filme: filme });
        } else {
            return res.status(404).json({ status: 404, message: 'Filme não encontrado.' });
        }
    } catch (error) {
        return res.status(500).json({ status: 500, message: 'Erro interno no servidor.' });
    }
};

const filtrarFilmes = async (req, res) => {
    const { nome } = req.query;

    if (!nome || nome.trim() === '') {
        return res.status(400).json({ status: 400, message: 'Informe o parâmetro "nome" na busca.' });
    }

    try {
        const filmes = await filmeModel.selectFilmesByFiltro(nome);

        if (filmes && filmes.length > 0) {
            return res.status(200).json({
                status: 200,
                quantidade: filmes.length,
                filmes: filmes
            });
        } else {
            return res.status(404).json({ status: 404, message: 'Nenhum filme corresponde ao filtro.' });
        }
    } catch (error) {
        return res.status(500).json({ status: 500, message: 'Erro interno no servidor.' });
    }
};

module.exports = {
    listarFilmes,
    buscarFilmePorId,
    filtrarFilmes
};
