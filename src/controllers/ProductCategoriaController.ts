import { Request, Response, Router } from "express";
import { AppDataSource } from "../data-source";
import { ProductCategory } from "../entity/ProductCategory";
import { PaginationService } from "../services/PaginationService";

const router = Router();
const categoryRepository = AppDataSource.getRepository(ProductCategory);

// Listar todas as categorias com paginação
router.get("/", async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const result = await PaginationService.paginate(categoryRepository, page, limit, {
      id: "ASC",
    });

    return res.json(result);
  } catch (error: any) {
    return res.status(500).json({
      error: true,
      message: error.message || "Erro ao buscar categorias",
    });
  }
});

// Buscar por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const category = await categoryRepository.findOneBy({ id: Number(id) });

    if (!category) {
      return res.status(404).json({ message: "Categoria não encontrada" });
    }

    return res.json(category);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar categoria", error });
  }
});

// Criar nova categoria
router.post("/", async (req: Request, res: Response) => {
  try {
    const category = categoryRepository.create(req.body);
    await categoryRepository.save(category);
    return res.status(201).json(category);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao criar categoria", error });
  }
});

// Atualizar categoria
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const category = await categoryRepository.findOneBy({ id: Number(id) });

    if (!category) {
      return res.status(404).json({ message: "Categoria não encontrada" });
    }

    categoryRepository.merge(category, req.body);
    await categoryRepository.save(category);

    return res.json(category);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar categoria", error });
  }
});

// Deletar categoria
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const category = await categoryRepository.findOneBy({ id: Number(id) });

    if (!category) {
      return res.status(404).json({ message: "Categoria não encontrada" });
    }

    await categoryRepository.remove(category);
    return res.json({ message: "Categoria deletada com sucesso!" });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao deletar categoria", error });
  }
});

export default router;
