const request = require("supertest");
const app = require("../app");

jest.mock("../weatherService", () => {
    return jest.fn(() => Promise.resolve({ temperature: 35 }));
});

describe("GET /irrigation", () => {

    test("Deve retornar status 200 e estrutura correta", async () => {

        const response = await request(app).get("/irrigation");

        expect(response.statusCode).toBe(200);

        expect(response.body).toHaveProperty("temperature");
        expect(response.body).toHaveProperty("advice");

        expect(response.body.temperature).toBe(35);
        expect(response.body.advice).toBe("Irrigação URGENTE");
    });

});