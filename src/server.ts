import { app } from "@/app"
import { routes } from "@/routes"
import { errorHandling } from "@/middlewares/error-handling"

const PORT = 3333

// app.post("/test", (request, response) => {
//   return response.json({ message: "Debug 03" })
// })

app.use("/", routes)
app.use(errorHandling)

app.listen(PORT, () => {
  console.log(`Servidor rodando na portal ${PORT}`)
})