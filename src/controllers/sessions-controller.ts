import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"
import { compare } from "bcrypt"
import { AppError } from "@/utils/AppError"
import { authConfig } from "@/configs/auth"
import { sign } from "jsonwebtoken"

class SessionsControllers {
  async create(request: Request, response: Response) {
    
    const bodySchema = z.object({
      email: z.string( { required_error: "O E-mail é obrigatório!" } ).email(),
      password: z.string().trim().min(6, { message: "O e-mail deve ter 6 caracteres!" })
    })

    const { email, password } = bodySchema.parse(request.body)

    const user = await prisma.user.findFirst( { where: { email } } )
    if(!user){
      throw new AppError("Usuário não encontrado!", 403)
    }

    const passwordMatched = await compare(password, user.password)
    if(!passwordMatched){
      throw new AppError("Senha não encontrado!", 401)
    }

    //Gera o token
    const { secret, expiresIn } = authConfig.jwt
    const token = sign({ role: user.role }, secret, {
      subject: user.id,
      expiresIn
    })

    //Desestrutura para retirar o PASSWORD
    const { password: hashedPassword, ...userWithoutPassword } = user

    return response.json( { token, user: userWithoutPassword } )
  }
}

export { SessionsControllers }