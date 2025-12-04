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
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("../entity/Product");
const ProductCategory_1 = require("../entity/ProductCategory");
const ProductSituation_1 = require("../entity/ProductSituation");
class CreateProductsSeeds {
    run(dataSource) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("Iniciando o seed para a tabela 'products'...");
            const productRepo = dataSource.getRepository(Product_1.Product);
            const productCategoryRepo = dataSource.getRepository(ProductCategory_1.ProductCategory);
            const productSituationRepo = dataSource.getRepository(ProductSituation_1.ProductSituation);
            const existingCount = yield productRepo.count();
            if (existingCount > 0) {
                console.log("A tabela 'products' já possui dados. Nenhuma alteração foi realizada!");
                return;
            }
            // Busca FKs corretas
            const activeSituation = yield productSituationRepo.findOneBy({ name: "Ativo" }); // ou nameSituation
            const electronicsCategory = yield productCategoryRepo.findOneBy({ name: "Eletrônicos" });
            const furnitureCategory = yield productCategoryRepo.findOneBy({ name: "Móveis" });
            if (!activeSituation || !electronicsCategory || !furnitureCategory) {
                throw new Error("Certifique-se de já ter feito seed de product_situations e product_categories!");
            }
            // Produtos
            const products = [
                {
                    name: "Notebook X",
                    productSituationId: activeSituation.id,
                    productCategoryId: electronicsCategory.id,
                },
                {
                    name: "Mesa de Escritório",
                    productSituationId: activeSituation.id,
                    productCategoryId: furnitureCategory.id,
                },
                {
                    name: "Celular",
                    productSituationId: activeSituation.id,
                    productCategoryId: furnitureCategory.id,
                },
                {
                    name: "Tablet Samsung",
                    productSituationId: activeSituation.id,
                    productCategoryId: furnitureCategory.id,
                },
            ];
            yield productRepo.save(products);
            console.log("Seed concluído com sucesso: produtos cadastrados!");
        });
    }
}
exports.default = CreateProductsSeeds;
