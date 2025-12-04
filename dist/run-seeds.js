"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const CreateSituationSeeds_1 = __importDefault(require("./seeds/CreateSituationSeeds"));
const CreateProductSituationsSeeds_1 = __importDefault(require("./seeds/CreateProductSituationsSeeds"));
const CreateProductCategoriesSeeds_1 = __importDefault(require("./seeds/CreateProductCategoriesSeeds"));
const CreateProductsSeeds_1 = __importDefault(require("./seeds/CreateProductsSeeds"));
const CreateUsersSeeds_1 = __importDefault(require("./seeds/CreateUsersSeeds"));
const runSeeds = () => __awaiter(void 0, void 0, void 0, function* () {
    console.log("Conectando ao banco de dados...");
    yield data_source_1.AppDataSource.initialize();
    console.log("Banco de dados conectado!");
    try {
        // Criar uma instancia das classes de seed
        const situationsSeeds = new CreateSituationSeeds_1.default();
        const userSeed = new CreateUsersSeeds_1.default();
        const productSituationsSeeds = new CreateProductSituationsSeeds_1.default();
        const productCategoriesSeeds = new CreateProductCategoriesSeeds_1.default();
        const productsSeeds = new CreateProductsSeeds_1.default();
        // Executa as seeds
        yield situationsSeeds.run(data_source_1.AppDataSource);
        yield userSeed.run(data_source_1.AppDataSource);
        yield productSituationsSeeds.run(data_source_1.AppDataSource);
        yield productCategoriesSeeds.run(data_source_1.AppDataSource);
        yield productsSeeds.run(data_source_1.AppDataSource);
    }
    catch (error) {
        console.log("Erro ao executar o seed:", error);
    }
    finally {
        yield data_source_1.AppDataSource.destroy();
        console.log("Finalizar conexão com o banco de dados encerrada.");
    }
});
runSeeds();
