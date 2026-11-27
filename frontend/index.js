import app from "./src/app.js";
import { db } from "./src/config/database.js";
import { seedProducts } from "./src/config/seed.js";

const port = Number(process.env.PORT ?? 3001);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT deve ser um número entre 1 e 65535.");
}

try {
  await db.authenticate();
  await db.sync();
  await seedProducts();

  app.listen(port, () => {
    console.log(`Backend ouvindo na porta ${port}.`);
  });
} catch (error) {
  console.error("Não foi possível iniciar o backend:", error);
  await db.close();
  process.exitCode = 1;
}
