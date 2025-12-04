import { Request, Response, Router } from "express";
import { AppDataSource } from "../data-source";
import { ProductSituation } from "../entity/ProductSituation";
import { PaginationService } from "../services/PaginationService";

const router = Router();
const situationRepository = AppDataSource.getRepository(ProductSituation);

// Listar todas as situações com paginação
router.get("/", async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const result = await PaginationService.paginate(
      situationRepository,
      page,
      limit,
      { id: "DESC" }
    );

    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao listar situações", error });
  }
});

// Buscar por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const situation = await situationRepository.findOneBy({ id: Number(id) });

    if (!situation) {
      return res.status(404).json({ message: "Situação não encontrada" });
    }

    return res.json(situation);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar situação", error });
  }
});

// Criar nova situação
router.post("/", async (req: Request, res: Response) => {
  try {
    const situation = situationRepository.create(req.body);
    await situationRepository.save(situation);
    return res.status(201).json(situation);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao criar situação", error });
  }
});

// Atualizar situação
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const situation = await situationRepository.findOneBy({ id: Number(id) });

    if (!situation) {
      return res.status(404).json({ message: "Situação não encontrada" });
    }

    situationRepository.merge(situation, req.body);
    await situationRepository.save(situation);

    return res.json(situation);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar situação", error });
  }
});

// Deletar situação
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const situation = await situationRepository.findOneBy({ id: Number(id) });

    if (!situation) {
      return res.status(404).json({ message: "Situação não encontrada" });
    }

    await situationRepository.remove(situation);
    return res.json({ message: "Situação deletada com sucesso!" });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao deletar situação", error });
  }
});

export default router;
