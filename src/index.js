import express from "express";
import { AppDataSource } from "./database/config.js";
import routes from"./routes.js";


const servidor = express();
servidor.use(express.json());
servidor.use("/",routes);
AppDataSource.initialize().then(() =>{
    console.log("Conectado ao banco de dados");
    servidor.listen(3333, () =>{
        console.log("servidor esta funcionando pronto para rodar ")
    });
}).catch((error) => {
    console.log("Houve um erro no servidor", error);
});