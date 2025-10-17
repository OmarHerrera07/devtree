import { Router } from "express";
import { createAccount, getUser, getUserByHandle, login, searchByHandle, updateProfile, uploadImage } from "./handlers";
import { body } from "express-validator";
import { handleInputErrors } from "./middleware/validations";
import { authenticate } from "./middleware/auth";

const router = Router();


router.get('/', (req, res) => {
    res.send('app')
});

/* Autenticación y registro */

router.post('/auth/register',

    body('handle')
        .notEmpty().withMessage('El handle no puede ir vació'),
    body('name').
        notEmpty().withMessage('El name no puede ir vació'),
    body('password').
        isLength({ min: 8 }).withMessage('El password es muy corto, debe tener al menos 8 caracteres'),
    body('email').
        isEmail().withMessage('El email no es válido'),
    handleInputErrors,
    createAccount
);

router.post('/auth/login',
    body('password').
        notEmpty().withMessage('El password es obligatorio'),
    body('email').
        isEmail().withMessage('El email no es válido'),
    handleInputErrors,
    login);

router.get('/user', authenticate, getUser)

router.patch('/user',
    body('handle')
        .notEmpty().withMessage('El handle no puede ir vació'),
    body('description')
        .notEmpty().withMessage('La description no puede ir vacía'),
    authenticate, updateProfile);

router.post('/user/image', authenticate, uploadImage);

router.get('/:handle', getUserByHandle);

router.post('/search',
    body('handle')
        .notEmpty().withMessage('El handle no puede ir vació'),
    handleInputErrors,
    searchByHandle
);


export default router;

