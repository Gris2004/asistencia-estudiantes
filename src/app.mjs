import express from 'express';
import router from './routes/routes.mjs'
import connectDB from './database/connection.mjs'
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//APIvariables
const app = express();

const port = 8000;
const ip = "localhost";

app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());
app.use('/api', router);
app.set('json spaces', 2);

await connectDB();

//api listening
app.listen(port, ip, () => {
    console.log(`Escuchando a la IP: ${ip} y al puerto ${port}`);
    console.log(`URL: http://${ip}:${port}`);
});
