import { readFileSync, readdirSync } from "fs";
import { buildSchema } from "graphql";
import path from "path";

const graphqlDir = path.join(__dirname, "../graphql");

const schemaString = readdirSync(graphqlDir)
  .filter((file) => file.endsWith(".graphql"))
  .map((file) => readFileSync(path.join(graphqlDir, file), "utf8"))
  .join("\n");

export const schema = buildSchema(schemaString);
