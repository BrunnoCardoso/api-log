import { Router } from "express"
import { usersRoutes } from "./users-routes"
import { sessionsRoutes } from "./sessions-routes"
import { deliveriesRoutes } from "./deliveries-routes"
import { deliveryLogRoutes } from "./delivery-log-routes"

const routes = Router()

// routes.post("/test", (request, response) => {
//    return response.json({ message: "Debug 07" })
//  })

routes.use("/users", usersRoutes)
routes.use("/sessions", sessionsRoutes)
routes.use("/deliveries", deliveriesRoutes)
routes.use("/delivery-log/", deliveryLogRoutes)

export { routes }