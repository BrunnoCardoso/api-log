import request from "supertest"
import { app } from "@/app"
import { expect, test, describe } from '@jest/globals';

describe("UsersController", () => {
  it("TESTE: Criação do novo usuário", async () => {
    
    const response = await request(app).post("/users").send({
      name: "Teste 01",
      email: "teste01@mail.com",
      password: "Senha123",
    })

    console.log("Passou por aqui Debug 03")

    expect(response.status).toBe(201)
    // expect(response.body).toHaveProperty("id")
    // expect(response.body.name).toBe("Teste 01")
  })
})