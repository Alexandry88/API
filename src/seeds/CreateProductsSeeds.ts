import { DataSource } from "typeorm";
import { Product } from "../entity/Product";
import { ProductCategory } from "../entity/ProductCategory";
import { ProductSituation } from "../entity/ProductSituation";

export default class CreateProductsSeeds {
  public async run(dataSource: DataSource): Promise<void> {
    console.log("Iniciando o seed para a tabela 'products'...");

    const productRepo = dataSource.getRepository(Product);
    const productCategoryRepo = dataSource.getRepository(ProductCategory);
    const productSituationRepo = dataSource.getRepository(ProductSituation);

    const existingCount = await productRepo.count();
    if (existingCount > 0) {
      console.log("A tabela 'products' já possui dados. Nenhuma alteração foi realizada!");
      return;
    }

    // Busca FKs corretas
    const activeSituation = await productSituationRepo.findOneBy({ name: "Ativo" });  // ou nameSituation
    const electronicsCategory = await productCategoryRepo.findOneBy({ name: "Eletrônicos" });
    const furnitureCategory = await productCategoryRepo.findOneBy({ name: "Móveis" });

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

    await productRepo.save(products);

    console.log("Seed concluído com sucesso: produtos cadastrados!");
  }
}
