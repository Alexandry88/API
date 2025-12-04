import { DataSource } from "typeorm";
import { ProductCategory } from "../entity/ProductCategory";

export default class CreateProductCategoriesSeeds {
  public async run(dataSource: DataSource): Promise<void> {
    const repo = dataSource.getRepository(ProductCategory);

    const count = await repo.count();
    if (count > 0) return;

    await repo.insert([
      { name: "Eletrônicos" },
      { name: "Móveis" }
    ]);
  }
}
