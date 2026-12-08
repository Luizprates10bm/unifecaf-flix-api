const express = require('express');
const cors = require('cors');
require('dotenv').config();

const filmeRoutes = require('./routes/filmeRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use(filmeRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Servidor UniFECAF Flix rodando na porta ${PORT}`);
});
