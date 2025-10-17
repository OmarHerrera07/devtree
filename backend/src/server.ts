import express from 'express';
import 'dotenv/config';
import router from './router';
import cors from "cors";
import { connectDB } from './config/db';
import { corsConfig } from './config/cors';

connectDB();

const app = express();

// Cors
app.use( cors( corsConfig))

// Leer datos de formularios
app.use(express.json())

// Routing

app.use('/', router);

export default app;
