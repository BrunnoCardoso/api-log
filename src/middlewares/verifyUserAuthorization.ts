import { Request, Response, NextFunction } from "express"
import { AppError } from "@/utils/AppError"

function verifyUserAuthorizations(role: string[]){
  return (request: Request, response: Response, next: NextFunction)=>{
    if(!request.user){
      throw new AppError("Erro! Usuário não encontrado.")
    }

    if(!role.includes(request.user.role)){
      throw new AppError("Erro! Tipo do usuário não permite realizar esta ação.")
    }

    return next()
  }

}

export { verifyUserAuthorizations }