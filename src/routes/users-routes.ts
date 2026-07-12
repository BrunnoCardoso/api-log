import { Router } from "express"
import { UsersController } from "@/controllers/users-controller"

const usersRoutes = Router()
const usersController = new UsersController()

// usersRoutes.post("/users", (req, res) => {
//   res.json({ message: "USUÁRIO - Criação Debug 2" })
// })

usersRoutes.post("/", usersController.create)
usersRoutes.get("/", usersController.index)

export { usersRoutes }