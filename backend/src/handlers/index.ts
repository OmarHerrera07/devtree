import type { Request, Response } from "express";

import slug from "slug";
import User from "../models/User";
import { checkPassword, hashPassword } from "../utils/auth";
import { generateJWT } from "../utils/jwt";
import formida from "formidable"
import formidable from "formidable";
import cloudinary from "../config/cloudinary";
import { v4 as uuid } from "uuid"


export const createAccount = async (req: Request, res: Response) => {



    const { email, password } = req.body;

    const userExiste = await User.findOne({ email });

    if (userExiste) {
        return res.status(409).json({
            error: 'El usuario ya existe'
        });
    }

    const handle = slug(req.body.handle, '');
    const handleExist = await User.findOne({ handle });

    if (handleExist) {
        return res.status(409).json({
            error: 'Nombre de usuario no disponible'
        });
    }

    const hash = await hashPassword(password);
    await User.create({
        ...req.body,
        password: hash,
        handle: handle
    });

    console.log('usuario guardado');
    res.send('Registro creado correctamente');

}

export const login = async (req: Request, res: Response) => {

    const { email, password } = req.body;

    // Revisar si el usuario esta registrado

    const user = await User.findOne({ email });


    if (!user) {
        return res.status(404).json({
            error: 'El usuario no existe'
        });
    }

    // Comprobar el password    

    const isMatch = await checkPassword(password, user.password);

    if (!isMatch) {
        return res.status(401).json({
            error: 'Password incorrecto'
        });
    }

    const token = generateJWT({ id: user.id });

    res.send(token);

}

export const getUser = async (req: Request, res: Response) => {
    return res.json(req.user);
}

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const { description, links } = req.body;
        const handle = slug(req.body.handle, '');
        const handleExist = await User.findOne({ handle });
        if (handleExist && handleExist.email !== req.user.email) {
            return res.status(409).json({
                error: 'Nombre de usuario no disponible'
            });
        }

        req.user.description = description;
        req.user.handle = handle;

        req.user.links = links;

        await req.user.save();

        res.send('Perfil actualizado correctamente');



    } catch (e) {
        const error = new Error('Hubo un error');
        return res.status(500).json({ error: error.message });
    }
}

export const uploadImage = async (req: Request, res: Response) => {
    const form = formidable({ multiples: false })
    try {
        form.parse(req, (error, fields, files) => {

            cloudinary.uploader.upload(files.file[0].filepath, { public_id: uuid() }, async function (error, result) {

                if (error) {
                    const { message } = new Error('Hubo un error al subir la imagen');
                    return res.status(500).json({ error: message });
                }
                if (result) {
                    req.user.image = result.secure_url;
                    await req.user.save();
                    res.json({ image: result.secure_url })
                }
            })
        })

    } catch (e) {
        const error = new Error('Hubo un error');
        return res.status(500).json({ error: error.message });
    }
}



export const getUserByHandle = async (req: Request, res: Response) => {
    try {

        const { handle } = req.params;

        const user = await User.findOne({ handle }).select('-_id -__v -email -password');

        if (!user) {
            const error = new Error('El usuario no existe');
            return res.status(404).json({ error: error.message })
        }

        res.json(user);

    } catch (e) {
        const error = new Error('Hubo un error');
        return res.status(500).json({ error: error.message });
    }
}

export const searchByHandle = async (req: Request, res: Response) => {
    try {

        const { handle } = req.body;        

        const user = await User.findOne({ handle }).select('-_id -__v -email -password');

        if (user) {
            const error = new Error(`${handle} ya está registrado`);
            return res.status(409).json({ error: error.message })
        }

        res.json(`${handle} está disponible`);

    } catch (e) {
        const error = new Error('Hubo un error');
        return res.status(500).json({ error: error.message });
    }
}


