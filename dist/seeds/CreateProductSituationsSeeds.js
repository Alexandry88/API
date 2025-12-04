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
const ProductSituation_1 = require("../entity/ProductSituation");
class CreateProductSituationsSeeds {
    run(dataSource) {
        return __awaiter(this, void 0, void 0, function* () {
            const repo = dataSource.getRepository(ProductSituation_1.ProductSituation);
            const count = yield repo.count();
            if (count > 0)
                return;
            yield repo.insert([
                { name: "Ativo" },
                { name: "Inativo" }
            ]);
        });
    }
}
exports.default = CreateProductSituationsSeeds;
