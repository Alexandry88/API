//Importar a biblioteca Express
import express from "express";
//Importar variaveis de ambiente
import dotenv from "dotenv";
//Imiportar a biblioteca para permitir conexão externa
import cors from 'cors';

//Carregar as variaveis do .env
dotenv.config()

//criar aplicação  Express
const app = express();

//Ciar um middleware para recever os dados no corpo da requisição
app.use(express.json());

//Criar middleware para receber os dados no corpo da requisição
app.use(cors());

//Incluir os controllers
import TestConnectionController from"./controllers/TestConnectionController";
import AuthController from "./controllers/AuthController";
import UsersController from "./controllers/AuthController"
import SituationsController from "./controllers/SituationsController";
import productsRoutes from "./controllers/ProductsController";
import productSituationController from "./controllers/ProductSituationController";
import productCategoriaController from "./controllers/ProductCategoriaController";
//Criar as rotas
app.use('/', TestConnectionController);
app.use('/', AuthController);
app.use('/', UsersController);
app.use('/', SituationsController);
app.use("/products", productsRoutes);
app.use("/situations", productSituationController);
app.use("/product-situations", productSituationController);
app.use("/categories", productCategoriaController);

//Iniciar o servidor na porta 8080
app.listen(process.env.PORT, () => {
  console.log(`Servidor iniciado na porta ${process.env.PORT}: http://localhost:${process.env.PORT}`);
});
