//importar a biblioteca Express
import express, { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Situation } from "../entity/Situation";
import * as yup from 'yup'
import { InstanceChecker, Not } from "typeorm";
//importar o arquivo com as credenciais do banco de dados

//criar aplicação  Express
const router = express.Router();



//Criar a LISTA
router.get("/situations", async (req: Request, res: Response) => {
  try {
    const situationRepository = AppDataSource.getRepository(Situation);
    const situations = await situationRepository.find();
    res.status(200).json(situations);
    return



  } catch (error) {
    res.status(500).json({
      messagem: "Erro ao Listar situação",
    });
    return
  }

});


//Criar a Visualização do Item cadastrado em situação
router.get("/situations/:id", async (req: Request, res: Response) => {
  try {

    const { id } = req.params;

    const situationRepository = AppDataSource.getRepository(Situation);
    const situations = await situationRepository.findOneBy({ id: parseInt(id) })

    if (!Situation) {
      res.status(404).json({
        messagem: "Situação nao encontrada",
      });
      return
    }
    res.status(200).json(situations);
    return

  } catch (error) {
    res.status(500).json({
      messagem: "Erro ao Listar situação",
    });
    return
  }

});


// Cadastra item no banco de dados
router.post('/situations', async (req: Request, res: Response) => {
  try {
    var data = req.body;


    const schema = yup.object().shape({
      nameSituation: yup.string()
        .required("O campo nome é obrigatório!")
        .min(3, "O campo nome deve ter no mínimo 3 caracteres!")
    });

    await schema.validate(data, { abortEarly: false });
    const situationRepository = AppDataSource.getRepository(Situation);

    const existingSituation = await situationRepository.findOne({
  where: { nameSituation: data.nameSituation }
})

if(existingSituation){
  res.status(400).json({
    mensagem : "Já existe uma situação cadastrada com esse nome!"
  });
  return;
}





    const newSituation = situationRepository.create(data);

    await situationRepository.save(newSituation);

    res.status(201).json({
      message: 'Situação cadastrada com sucesso!',
      situation: newSituation,
    });
  } catch (error) {
    if (error instanceof yup.ValidationError) {
      res.status(400).json({
        mensagem: error.errors
      });
      return
    }
    res.status(500).json({
      message: 'Erro ao cadastrar situação!',
    });
  }
});


// Faz a atualização do item cadastrado 
router.put("/situations/:id", async (req: Request, res: Response) => {

  try {

    const { id } = req.params;

    var data = req.body;

    const schema = yup.object().shape({
      nameSituation: yup.string()
        .required("O campo nome é obrigatório!")
        .min(3, "O campo nome deve ter no mínimo 3 caracteres!")
    });

    await schema.validate(data, { abortEarly: false });

    const situationRepository = AppDataSource.getRepository(Situation);
    const situation = await situationRepository.findOneBy({ id: Number(id) })

    if (!situation) {
      res.status(404).json({
        message: 'Situação não encontrada!',
      });
      return
    }

    const existingSituation = await situationRepository.findOne({
  where: {
     nameSituation: data.nameSituation,
     id: Not(parseInt(id))
     }
})

if(existingSituation){
  res.status(400).json({
    mensagem : "Já existe uma situação cadastrada com esse nome!"
  });
  return;
}


    //Atualiza os dados
    situationRepository.merge(situation, data)

    //Salvar as alterações de dados
    const updateSituation = await situationRepository.save(situation)

    res.status(200).json({
      message: 'Situação atualizada com sucesso!',
      situation: updateSituation,
    });

  } catch (error) {
    if (error instanceof yup.ValidationError) {
      res.status(400).json({
        mensagem: error.errors
      });
      return
    }

    res.status(500).json({
      message: 'Erro ao atualizar situação!',
    });

  }
});


// Remove o item cadastrado no banco de dados
router.delete("/situations/:id", async (req: Request, res: Response) => {

  try {

    const { id } = req.params;

    const situationRepository = AppDataSource.getRepository(Situation);
    const situation = await situationRepository.findOneBy({ id: Number(id) })

    if (!situation) {
      res.status(404).json({
        message: 'Situação não encontrada!',
      });
      return
    }

    //Remover os dados no banco de dados
    await situationRepository.remove(situation)

    res.status(200).json({
      message: 'Situação foi removida com sucesso!',
    });

  } catch (error) {
    res.status(500).json({
      message: 'Erro ao atualizar situação!',
    });
    return
  }
})






//Criar a rota POST
router.post("/situations", async (req: Request, res: Response) => {
  try {
    var data = req.body;

    const situationRepository = AppDataSource.getRepository(Situation);
    const newSituation = situationRepository.create(data);
    await situationRepository.save(newSituation);
    res.status(201).json({
      messagem: "Situação cadastrada com sucesso!",
      situation: newSituation,
    });

  } catch (error) {
    res.status(500).json({
      messagem: "Erro ao cadastrar situação",
    });
  }
});

//Exportar a instrução da rota

export default router