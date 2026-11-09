import"reflect-metadata";
import { DataSource } from "typeorm";
import user from"../model/user.js";
import prestador from"../model/prestador.js";
import cliente from"../model/cliente.js";

const AppDataSource = new DataSource({
    type:"mysql",
    host:"localhost",
    username:"root",
    password:"86741661",
    port:3306,
    database:"lavamove",
    entities:[user,prestador,cliente],
    migrations:["./src/database/migrations"],
})
export {AppDataSource};/* Default possibilita exportar a variavel e alterar o nome no projeto index , e nao utiliza chaves, quando se utiliza chaves e o metodo de exportação nomeada e utiliza chaves e o nome da variavel nao pode ser alterado , */
