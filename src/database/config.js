
import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";

import user from "../model/user.js";
import prestador from "../model/prestador.js";
import cliente from "../model/cliente.js";

const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    username: "root",
    password: process.env.DB_PASSWORD,
    port: 3306,
    database: "lavamove",
    entities: [user, prestador, cliente],
    migrations: ["./src/database/migrations"],
});

export { AppDataSource };
