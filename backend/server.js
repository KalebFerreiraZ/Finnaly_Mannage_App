import express from "express";
import cors from "cors";
import db, { dbCombustivel, dbSeg } from "./db.js";

const app = express();

const allowedOrigins = [
    "https://finnaly-mannage-app.vercel.app",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Origem nao permitida pelo CORS."));
    }
}));

app.use(express.json());

// Meses permitidos para selecionar collections.
const meses = [
    "janeiro",
    "fevereiro",
    "marco",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro"
];

// Validação compartilhada.
function validarDados(req, res) {
    const matricula = String(req.body?.matricula ?? "").trim();
    const mes = req.body?.mes;

    if (!/^[0-9]{3,20}$/.test(matricula)) {
        res.status(400).json({
            message: "Matrícula inválida."
        });

        return null;
    }

    if (typeof mes !== "string" || !meses.includes(mes)) {
        res.status(400).json({
            message: "Mês inválido."
        });

        return null;
    }

    return { matricula, mes };
}

// Função compartilhada para consultar os bancos.
async function consultarUsuario(database, req, res, nomeBanco) {
    try {
        const dados = validarDados(req, res);

        if (!dados) return;

        const { matricula, mes } = dados;

        // Seleciona a collection correspondente ao mês.
        const collectionName = mes;
        const collection = database.collection(collectionName);

        // Procura o motorista pela matrícula.
        const usuario = await collection.findOne({
            matricula: matricula
        });

        if (!usuario) {
            return res.status(404).json({
                message: "Usuário não encontrado."
            });
        }

        // Retorna os dados encontrados.
        return res.status(200).json({
            dados: usuario
        });

    } catch (error) {
        console.error(`Erro ao consultar ${nomeBanco}:`, error);

        return res.status(500).json({
            message: `Erro interno ao consultar ${nomeBanco}.`
        });
    }
}

// ==========================================
// RV / DIÁRIAS
// ==========================================

app.put("/read", async (req, res) => {
    return consultarUsuario(db, req, res, "RV / Diárias");
});

// ==========================================
// CONSUMOS / COMBUSTÍVEL
// ==========================================

app.put("/consumos", async (req, res) => {
    return consultarUsuario(
        dbCombustivel,
        req,
        res,
        "Consumos"
    );
});

// ==========================================
// SEGURANÇA
// ==========================================

app.put("/seguranca", async (req, res) => {
    return consultarUsuario(
        dbSeg,
        req,
        res,
        "Segurança"
    );
});

// ==========================================
// TESTE DO SERVIDOR
// ==========================================

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Servidor funcionando!"
    });
});

// ==========================================
// INICIALIZAÇÃO
// ==========================================

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});