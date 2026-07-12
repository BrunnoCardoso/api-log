import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"
import { AppError } from "@/utils/AppError"

class DeliveriesController{

  async create(request: Request, response: Response){
    const bodySchema = z.object({
      user_id: z.string().uuid(),
      description: z.string().trim().min(4, { message: "Descrição precisar ser maior que 4!" }),
    })

    const { user_id, description } = bodySchema.parse(request.body)

    await prisma.delivery.create({
      data: {
        userId: user_id,
        description
      }
    })

    return response.json({ message: "Pedido criado com sucesso!" })
  }

  async index(request: Request, response: Response){
    
    // const deliveries = await prisma.$queryRaw`
    //   SELECT u.name, d.description, d."status", d.created_at FROM deliveries AS d INNER JOIN users AS u ON u.id = d.user_id
    // `
    const deliveries = await prisma.delivery.findMany({
      include: {
        user: { select: { name: true, email: true } }
      }
    })
    
    return response.json({ deliveries })
  }

}

export { DeliveriesController }