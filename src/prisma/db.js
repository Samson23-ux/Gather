import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import { contractJson } from "./models/contract.json" with { type: "json" };
import { createClient } from "redis";

const contract = contractFromJson(contractJson);
export const db = postgres({ contract, url: process.env.DATABASE_URL });

export const redis = createClient({url: process.env.REDIS_URL});
