const axios = require("axios");
const getWeather = require("../weatherService");

jest.mock("axios");

describe("Weather Service", () => {

    test("Deve retornar temperatura corretamente do JSON", async () => {

        axios.get.mockResolvedValue({
            data: {
                current_weather: {
                    temperature: 28
                }
            }
        });

        const result = await getWeather(-12.97, -38.50);

        expect(result).toEqual({
            temperature: 28
        });
    });

});