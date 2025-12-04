import { AppDataSource } from "./data-source";
import CreateSituationSeeds from "./seeds/CreateSituationSeeds";
import CreateProductSituationsSeeds from "./seeds/CreateProductSituationsSeeds";
import CreateProductCategoriesSeeds from "./seeds/CreateProductCategoriesSeeds";
import CreateProductsSeeds from "./seeds/CreateProductsSeeds";
import CreateUsersSeed from "./seeds/CreateUsersSeeds";

const runSeeds = async () => {
  console.log("Conectando ao banco de dados...");

  await AppDataSource.initialize();
  console.log("Banco de dados conectado!");

  try {
    // Criar uma instancia das classes de seed
    const situationsSeeds = new CreateSituationSeeds();
    const userSeed = new CreateUsersSeed();
    const productSituationsSeeds = new CreateProductSituationsSeeds();
    const productCategoriesSeeds = new CreateProductCategoriesSeeds();
    const productsSeeds = new CreateProductsSeeds();

    // Executa as seeds
    await situationsSeeds.run(AppDataSource);
    await userSeed.run(AppDataSource);
    await productSituationsSeeds.run(AppDataSource);
    await productCategoriesSeeds.run(AppDataSource);
    await productsSeeds.run(AppDataSource);

  } catch (error) {
    console.log("Erro ao executar o seed:", error);
  } finally {
    await AppDataSource.destroy();
    console.log("Finalizar conexão com o banco de dados encerrada.");
  }
};

runSeeds();
