import express from 'express';
import router from './routes/routes.mjs'

//APIvariables
const app = express();

const port = 8000;
const ip = "localhost";

app.use(express.json());
app.use('/api', router);
app.set('json spaces', 2);

//api listening
app.listen(port, ip, () => {
    console.log(`Escuchando a la IP: ${ip} y al puerto ${port}`);
    console.log(`URL: http://${ip}:${port}`);
});
