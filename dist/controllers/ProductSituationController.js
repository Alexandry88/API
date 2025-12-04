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
const ProductSituation_1 = require("../entity/ProductSituation");
const PaginationService_1 = require("../services/PaginationService");
const router = (0, express_1.Router)();
const situationRepository = data_source_1.AppDataSource.getRepository(ProductSituation_1.ProductSituation);
// Listar todas as situações com paginação
router.get("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const result = yield PaginationService_1.PaginationService.paginate(situationRepository, page, limit, { id: "DESC" });
        return res.json(result);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao listar situações", error });
    }
}));
// Buscar por ID
router.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const situation = yield situationRepository.findOneBy({ id: Number(id) });
        if (!situation) {
            return res.status(404).json({ message: "Situação não encontrada" });
        }
        return res.json(situation);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao buscar situação", error });
    }
}));
// Criar nova situação
router.post("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const situation = situationRepository.create(req.body);
        yield situationRepository.save(situation);
        return res.status(201).json(situation);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao criar situação", error });
    }
}));
// Atualizar situação
router.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const situation = yield situationRepository.findOneBy({ id: Number(id) });
        if (!situation) {
            return res.status(404).json({ message: "Situação não encontrada" });
        }
        situationRepository.merge(situation, req.body);
        yield situationRepository.save(situation);
        return res.json(situation);
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao atualizar situação", error });
    }
}));
// Deletar situação
router.delete("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const situation = yield situationRepository.findOneBy({ id: Number(id) });
        if (!situation) {
            return res.status(404).json({ message: "Situação não encontrada" });
        }
        yield situationRepository.remove(situation);
        return res.json({ message: "Situação deletada com sucesso!" });
    }
    catch (error) {
        return res.status(500).json({ message: "Erro ao deletar situação", error });
    }
}));
exports.default = router;
