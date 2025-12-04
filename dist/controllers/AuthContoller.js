"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//importar a biblioteca Express
const express_1 = __importDefault(require("express"));
//importar o arquivo com as credenciais do banco de dados
//criar aplicação  Express
const router = express_1.default.Router();
//Criar a rota GET principal
router.get("/", (req, res) => (res.send("Bem-vindo Pessoal tela de togin da rota!!")));
//Exportar a instrução da rota
exports.default = router;
