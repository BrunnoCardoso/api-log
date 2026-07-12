import { Request, Response } from "express"
import { z } from "zod"
import { prisma } from "@/database/prisma"
import { AppError } from "@/utils/AppError"

class DeliveryLogController {
  async create(request: Request, response: Response){
    const bodySchema = z.object({
      delivery_id: z.string().uuid(),
      description: z.string()
    })
    
    const { delivery_id, description } = bodySchema.parse(request.body)

    const delivery = await prisma.delivery.findUnique({
      where: {
        id: delivery_id
      }
    })

    if(!delivery){
      throw new AppError("Erro! Pedido a ser alterado não encontrado.", 404)
    }

    if(delivery.status === "delivered"){
      throw new AppError("Erro! Pedido com status 'Entregue', não pode ter o status alterado.")
    }

    if(delivery.status === "processing"){
      throw new AppError("Erro! Pedido com status 'Processing', antes de registrar os Logs precisa mudar o status para 'Shipped'")
    }

    await prisma.deliveryLog.create({
      data: {
        deliveryId: delivery_id,
        description
      }
    })

    response.status(201).json( { message: "Status do pedido alterado com sucesso!" } )
  }

  async show(request: Request, response: Response){
    const paramsShema = z.object({
      delivery_id: z.string().uuid()
    })

    const { delivery_id } = paramsShema.parse(request.params)

    const delivery = await prisma.delivery.findUnique({
      where: {
        id: delivery_id
      },
      include: {
        logs: { select: { description: true, id: true } },
        user: true
      }
    })

    if(request.user?.role === "customer" && request.user.id !== delivery?.userId){
      throw new AppError("Usuário não pode visualizar este pedido.", 401)
    }

    response.json({ delivery })
  }
}

export { DeliveryLogController }