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
const ProductCategory_1 = require("../entity/ProductCategory");
const PaginationService_1 = require("../services/PaginationService");
const router = (0, express_1.Router)();
const categoryRepository = data_source_1.AppDataSource.getRepository(ProductCategory_1.ProductCategory);
// Listar todas as categorias com paginação
router.get("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const result = yield PaginationService_1.PaginationService.paginate(categoryRepository, page, limit, {
            id: "ASC",
        });
        return res.json(result);
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            message: error.message || "Erro ao buscar categorias",
        });
    }
}));
// Buscar por ID
router.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const category = yield categoryRepository.findOneBy({ id: Number(id) });
        if (!category) {
            return res.status(404).json({ message: "Categoria não encontrada" });
        }
        return res.json(category);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao buscar categoria", error });
    }
}));
// Criar nova categoria
router.post("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const category = categoryRepository.create(req.body);
        yield categoryRepository.save(category);
        return res.status(201).json(category);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao criar categoria", error });
    }
}));
// Atualizar categoria
router.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const category = yield categoryRepository.findOneBy({ id: Number(id) });
        if (!category) {
            return res.status(404).json({ message: "Categoria não encontrada" });
        }
        categoryRepository.merge(category, req.body);
        yield categoryRepository.save(category);
        return res.json(category);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao atualizar categoria", error });
    }
}));
// Deletar categoria
router.delete("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const category = yield categoryRepository.findOneBy({ id: Number(id) });
        if (!category) {
            return res.status(404).json({ message: "Categoria não encontrada" });
        }
        yield categoryRepository.remove(category);
        return res.json({ message: "Categoria deletada com sucesso!" });
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao deletar categoria", error });
    }
}));
exports.default = router;
