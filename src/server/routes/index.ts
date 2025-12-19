import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';

import { CidadesController } from "../controllers/";

const router = Router();

//-- Aqui é a rota para testar se a API está funcionando
router.get("/", (_, res) => {
    return res.send("Funcionando");
});

//-- Rota para criar cidades
router.post("/cidades", CidadesController.createQueryValidator, CidadesController.createBodyValidator, CidadesController.create);


export { router };
