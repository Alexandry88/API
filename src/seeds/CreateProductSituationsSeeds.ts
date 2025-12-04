import { DataSource } from "typeorm";
import { ProductSituation } from "../entity/ProductSituation";

export default class CreateProductSituationsSeeds {
  public async run(dataSource: DataSource): Promise<void> {
    const repo = dataSource.getRepository(ProductSituation);

    const count = await repo.count();
    if (count > 0) return;

    await repo.insert([
      { name: "Ativo" },
      { name: "Inativo" }
    ]);
  }
}
