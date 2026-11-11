import express from  "express";
import { AppDataSource } from "../database/config.js"; /**importando o file da pasta database para pegar as conexoes com o banco dedadps  */
import user from "../model/user.js"; 
import { IsNull } from "typeorm";

const route = express.Router(); /*Router e a variavel que vai conter todos os metodos disponiveis, e vai ser rotas que leve para os endsponits(Metodos http + url: post, get, delete, put/pacth) */
const table = AppDataSource.getRepository(user);


 /*get e um endpoint que tem a finalidade de buscar algo. a arrow function ()=> {}, no caso do exemplo e pra mostrar uma requisição do usuario  e de uma resposta (response), para o usuario.
 PAra rodar o arquivo no google primeiro e yarn dev para ver se o servidor ta funcionando,logo em seguida eu venho com o link no navegador: localhost:3333/user
 para criar subrotas para indentificar o endpoit selecionando (get (PESQUISAR NO BANCO DE DADOS PRO BANCO DEVOLVER UM JSON), post(Metodo para salvar itens cadastranos no banco de dados),put/pacth,delete), localhost:3333/user/exemplo,
 request e uma requisição que o frontmanda pro bacck, e response e o que o back manda pro front*/


 
//  route.get("/",async (request, response) => { /**o find busca todos os itens sem filtro */
//    const users  = await table.find();
//    return response.status(200).send({response:users});
// });

 
 route.get("/",async (request, response) => {  /** O findBy busca atraves d eum item selecionado */
   const users  = await table.findBy({deleteAt:IsNull()});
   return response.status(200).send({response:users});
});

route.get("/:term",async (request, response) => {  /** O findBy busca atraves d eum item selecionado */
   const {term} = request.params
   const users  = await table.findBy({typeUser:term});
   return response.status(200).send({response:users});
});


/**criei as variavies para mostrar o */
route.post("/", async (request,response) => {
   const {name, email,password,typeUser} =request.body;
   if(name.length < 2){
    return response.status(400).send({response:"o Nome deve ter no minimo 2 carctere"})
   }

   if(!email.includes("@")){
    return response.status(400).send({response: "E-mail invalido"})
   }

   if(password.length <8 ){
    return response.status(400).send({response:"Senha invalida"})
   }

   if (typeUser.toLowerCase() !== "admin" && typeUser.toLowerCase() !== "comum"){
    return response.status(400).send({response:"Voce nao tem autorização"})

   }
   try{
       const dataUser = table.create({name,email,password,typeUser});
     /** CRiando uma variavel para armazenar os dados do ususario para  criar uma tabela no banco de dados */
 await table.save(dataUser);/**função para salvar os itens da tabela */

  return response.status(200).send({response: "USUARIO CADASTRADO"});
   } catch(error){
    return response.status(500).send({response:error})
   }
   



});
  
route.put("/:id",async (request,response) => {
 const {name,email,typeUser,password}= request.body;
 const {id} = request.params;

   if(name.length < 2){
    return response.status(400).send({response:"o Nome deve ter no minimo 2 carctere"})
   }

   if(!email.includes("@")){
    return response.status(400).send({response: "E-mail invalido"})
   }

   if(password.length <8 ){
    return response.status(400).send({response:"Senha invalida"})
   }

   if (typeUser.toLowerCase() !== "admin" && typeUser.toLowerCase() !== "comum"){
    return response.status(400).send({response:"Voce nao tem autorização"})
   }
   
try{
   await  table.update({id},{email,password,typeUser,name});

    return response.status(200).send({response:"Dado atualizado com sucesso"});

}catch(err){
   return  response.status(500).send({response:err})
}




});route.delete("/:id", async (request,response) =>{
   const {id} = request.params;
   // Hard delete o dado e excluido permanentemente do banco
   try{
      // await table.delete(({id}));
      await  table.update({id},{deleteAt:() => "CURRENT_TIMESTAMP"

      });
      response.status(200).send({response:"Usuario do tipo logian deletado com sucesso"})

   }catch (err){
   return response.status(500).send
   ({response: err});
   }
})


export  default route;


