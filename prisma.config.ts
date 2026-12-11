import "dotenv/config.js";
import { definePrismaConfig } from "prisma/config";
import {
  defineConfig as ormConfig,
  postgres18,
  postgresDriver,
} from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/prisma/models/*.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: { connection: process.env.DATABASE_URL },
  }),
  skills: { check: false },
});
