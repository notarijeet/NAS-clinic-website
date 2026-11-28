import { createApp } from "./app";
import { connectDatabase } from "./config/db";
import { env } from "./config/env";

async function startServer() {
  await connectDatabase();

  const app = createApp();
  app.listen(env.PORT, () => {
    console.info(
      `[server] NAS Clinic API listening on port ${env.PORT} (${env.NODE_ENV})`
    );
  });
}

startServer().catch((error) => {
  console.error("[server] Fatal startup error:", error);
  process.exit(1);
});
