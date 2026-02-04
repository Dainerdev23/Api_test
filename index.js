import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/saludo', (req, res) => {
  res.send('Hello world!');
});

app.get('/api/mode', (req, res) => {
  res.json({
    mode: process.env.APP_MODE,
    version: process.env.APP_VERSION
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
