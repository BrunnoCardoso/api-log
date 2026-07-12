import { Router } from "express"
import { DeliveryLogController } from "@/controllers/delivery-log-controller"
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated"
import { verifyUserAuthorizations } from "@/middlewares/verifyUserAuthorization"

const deliveryLogRoutes = Router()
const deliveryLogController = new DeliveryLogController()

deliveryLogRoutes.use(ensureAuthenticated)
deliveryLogRoutes.post("/", verifyUserAuthorizations(["sale"]), deliveryLogController.create)
deliveryLogRoutes.get("/:delivery_id", verifyUserAuthorizations(["sale", "customer"]), deliveryLogController.show)

export { deliveryLogRoutes }
