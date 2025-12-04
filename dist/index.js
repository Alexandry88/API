"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//Importar a biblioteca Express
const express_1 = __importDefault(require("express"));
//Importar variaveis de ambiente
const dotenv_1 = __importDefault(require("dotenv"));
//Imiportar a biblioteca para permitir conexão externa
const cors_1 = __importDefault(require("cors"));
//Carregar as variaveis do .env
dotenv_1.default.config();
//criar aplicação  Express
const app = (0, express_1.default)();
//Ciar um middleware para recever os dados no corpo da requisição
app.use(express_1.default.json());
//Criar middleware para receber os dados no corpo da requisição
app.use((0, cors_1.default)());
//Incluir os controllers
const TestConnectionController_1 = __importDefault(require("./controllers/TestConnectionController"));
const AuthController_1 = __importDefault(require("./controllers/AuthController"));
const AuthController_2 = __importDefault(require("./controllers/AuthController"));
const SituationsController_1 = __importDefault(require("./controllers/SituationsController"));
const ProductsController_1 = __importDefault(require("./controllers/ProductsController"));
const ProductSituationController_1 = __importDefault(require("./controllers/ProductSituationController"));
const ProductCategoriaController_1 = __importDefault(require("./controllers/ProductCategoriaController"));
//Criar as rotas
app.use('/', TestConnectionController_1.default);
app.use('/', AuthController_1.default);
app.use('/', AuthController_2.default);
app.use('/', SituationsController_1.default);
app.use("/products", ProductsController_1.default);
app.use("/situations", ProductSituationController_1.default);
app.use("/product-situations", ProductSituationController_1.default);
app.use("/categories", ProductCategoriaController_1.default);
//Iniciar o servidor na porta 8080
app.listen(process.env.PORT, () => {
    console.log(`Servidor iniciado na porta ${process.env.PORT}: http://localhost:${process.env.PORT}`);
});
