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
const express_1 = require("express");
const data_source_1 = require("../data-source");
const Product_1 = require("../entity/Product");
const PaginationService_1 = require("../services/PaginationService");
const router = (0, express_1.Router)();
const productRepository = data_source_1.AppDataSource.getRepository(Product_1.Product);
// // Listar todos os produtos
// router.get("/", async (req: Request, res: Response) => {
//   try {
//     const products = await productRepository.find();
//     return res.json(products);
//   } catch (error) {
//     return res.status(500).json({ message: "Erro ao buscar produtos", error });
//   }
// });
// Listar todos os produtos com paginação
router.get("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const result = yield PaginationService_1.PaginationService.paginate(productRepository, page, limit, {
            id: "ASC", // ou qualquer campo que quiser ordenar
        });
        return res.json(result);
    }
    catch (error) {
        return res.status(400).json({
            error: true,
            message: error.message || "Erro ao buscar produtos",
        });
    }
}));
router.post("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name, productSituationId, productCategoryId } = req.body;
        if (!name || !productSituationId || !productCategoryId) {
            return res.status(400).json({ message: "Preencha todos os campos!" });
        }
        const newProduct = productRepository.create({
            name,
            productSituationId,
            productCategoryId,
        });
        yield productRepository.save(newProduct);
        return res.status(201).json({ message: "Produto criado com sucesso!", product: newProduct });
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao criar produto", error });
    }
}));
// Atualizar produto por ID
router.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { name, productSituationId, productCategoryId } = req.body;
        const product = yield productRepository.findOneBy({ id: Number(id) });
        if (!product) {
            return res.status(404).json({ message: "Produto não encontrado" });
        }
        product.name = name !== null && name !== void 0 ? name : product.name;
        product.productSituationId = productSituationId !== null && productSituationId !== void 0 ? productSituationId : product.productSituationId;
        product.productCategoryId = productCategoryId !== null && productCategoryId !== void 0 ? productCategoryId : product.productCategoryId;
        yield productRepository.save(product);
        return res.json({ message: "Produto atualizado com sucesso!", product });
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao atualizar produto", error });
    }
}));
// Deletar produto por ID
router.delete("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const product = yield productRepository.findOneBy({ id: Number(id) });
        if (!product) {
            return res.status(404).json({ message: "Produto não encontrado" });
        }
        yield productRepository.remove(product);
        return res.json({ message: "Produto deletado com sucesso!" });
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao deletar produto", error });
    }
}));
// Buscar produto por ID
router.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const product = yield productRepository.findOneBy({ id: Number(id) });
        if (!product) {
            return res.status(404).json({ message: "Produto não encontrado" });
        }
        return res.json(product);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao buscar produto", error });
    }
}));
exports.default = router;
