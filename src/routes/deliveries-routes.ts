import { Router } from "express"
import { DeliveriesController } from "@/controllers/deliveries-controller"
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated"
import { verifyUserAuthorizations } from "@/middlewares/verifyUserAuthorization"
import { DeliveriesStatusController } from "@/controllers/deliveries-status-controller"

const deliveriesRoutes = Router()
const deliveriesController = new DeliveriesController()
const deliveriesStatusController = new DeliveriesStatusController()

deliveriesRoutes.use(ensureAuthenticated, verifyUserAuthorizations(["sale"]))
deliveriesRoutes.post("/", deliveriesController.create)
deliveriesRoutes.get("/", deliveriesController.index)
deliveriesRoutes.patch("/:id", deliveriesStatusController.update)

export { deliveriesRoutes }