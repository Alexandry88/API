import { Request, Response, Router } from "express";
import { AppDataSource } from "../data-source";
import { Product } from "../entity/Product";
import { PaginationService } from "../services/PaginationService";

const router = Router();
const productRepository = AppDataSource.getRepository(Product);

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
router.get("/", async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const result = await PaginationService.paginate(productRepository, page, limit, {
      id: "ASC", // ou qualquer campo que quiser ordenar
    });

    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({
      error: true,
      message: error.message || "Erro ao buscar produtos",
    });
  }
});

router.post("/", async (req: Request, res: Response) => {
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

    await productRepository.save(newProduct);

    return res.status(201).json({ message: "Produto criado com sucesso!", product: newProduct });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao criar produto", error });
  }
});

// Atualizar produto por ID
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, productSituationId, productCategoryId } = req.body;

    const product = await productRepository.findOneBy({ id: Number(id) });

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    product.name = name ?? product.name;
    product.productSituationId = productSituationId ?? product.productSituationId;
    product.productCategoryId = productCategoryId ?? product.productCategoryId;

    await productRepository.save(product);

    return res.json({ message: "Produto atualizado com sucesso!", product });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar produto", error });
  }
});


// Deletar produto por ID
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const product = await productRepository.findOneBy({ id: Number(id) });

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    await productRepository.remove(product);

    return res.json({ message: "Produto deletado com sucesso!" });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao deletar produto", error });
  }
});


// Buscar produto por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await productRepository.findOneBy({ id: Number(id) });

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao buscar produto", error });
  }
});

export default router;
