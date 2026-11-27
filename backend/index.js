import app from "./Src/app.js";
import { seedProducts } from "./Src/config/seed.js";

const port = Number(process.env.PORT ?? 3001);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT deve ser um número entre 1 e 65535.");
}

try {
  await seedProducts();

  app.listen(port, () => {
    console.log(`Backend ouvindo na porta ${port}.`);
  });
} catch (error) {
  console.error("Não foi possível iniciar o backend:", error);
  process.exitCode = 1;
}
