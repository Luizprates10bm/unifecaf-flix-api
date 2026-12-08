const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const selectAllFilmes = async () => {
    return await prisma.filme.findMany();
};

const selectFilmeById = async (id) => {
    return await prisma.filme.findUnique({
        where: { id: Number(id) }
    });
};

const selectFilmesByFiltro = async (termo) => {
    return await prisma.filme.findMany({
        where: {
            OR: [
                { nome: { contains: termo } },
                { sinopse: { contains: termo } }
            ]
        }
    });
};

module.exports = {
    selectAllFilmes,
    selectFilmeById,
    selectFilmesByFiltro
};
