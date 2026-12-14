import express from 'express';
import mutantRoutes from './routes/mutantRoutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api/mutants', mutantRoutes);

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
