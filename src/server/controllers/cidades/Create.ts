import { Request, RequestHandler, Response } from "express";
import { StatusCodes } from "http-status-codes";
import * as yup from 'yup';

// -- Interface de cidade
interface ICidade {
    nome: string
}

// -- Schema de validação de dados do yup
const bodyValidation: yup.ObjectSchema<ICidade> = yup.object().shape({
    nome: yup.string().required().min(3),
    estado: yup.string().required().min(3)
});

interface IFilter {
    filter?: string;
}

// -- Middleware de validação dos tipos de dados de entrada da api
export const createBodyValidator: RequestHandler = async (req, res, next) => {

    try {
        await bodyValidation.validate(req.body, { abortEarly: false });
        return next();

    } catch(err) {
        const yupError = err as yup.ValidationError;
        const errors: Record<string, string> = {};

        yupError.inner.forEach(error => {
            if (!error.path) return;
            errors[error.path] = error.message;
        });

        return res.status(StatusCodes.BAD_REQUEST).json({errors});
    }

};


// -- Schema de filtragem da query
const queryValidation: yup.ObjectSchema<IFilter> = yup.object().shape({
    filter: yup.string().required().min(3)
});

// -- Middleware de validação das queries de dados de entrada da api
export const createQueryValidator: RequestHandler = async (req, res, next) => {

    try {
        await queryValidation.validate(req.query, { abortEarly: false });
        return next();

    } catch(err) {
        const yupError = err as yup.ValidationError;
        const errors: Record<string, string> = {};

        yupError.inner.forEach(error => {
            if (!error.path) return;
            errors[error.path] = error.message;
        });

        return res.status(StatusCodes.BAD_REQUEST).json({errors});
    }

};


// -- Função que vai realizar a operação no banco de dados
export const create = async (req: Request<{}, {}, ICidade>, res: Response) => {

    console.log(req.body);

    return res.send('Create!');
};