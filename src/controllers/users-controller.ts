import { Request, Response } from "express"
import { z } from "zod"
import { hash } from "bcrypt"
import { prisma } from "@/database/prisma"
import { AppError } from "@/utils/AppError"

class UsersController {
  async create(request: Request, response: Response){
    const bodySchema = z.object({
      name: z.string().trim().min(2),
      email: z.string().email(),
      password: z.string().min(6)
    })

    const { name, email, password } = bodySchema.parse(request.body)

    //Check if email is inserted
    const checkEmail = await prisma.user.findFirst( { where: { email } } )
    if(checkEmail){
      throw new AppError("E-mail já cadastrado!")
    }

    const hashedPassword = await hash(password, 8)

    //Inserters the user 
    const user = await prisma.user.create( {
      data: {
        name,
        email,
        password: hashedPassword
      }
    } )

    //Desestrutura o retorno retirando a senha, para exibir na sequência
    const { password: _, ...userWithoutPassword} = user
    
    return response.status(201).json({ userWithoutPassword })
  }

  async index(request: Request, response: Response){

    const user = await prisma.user.findMany()

    return response.json({ user })
  }
}
export { UsersController }