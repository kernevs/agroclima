// Antes da correção, eu estava acessando o campo errado da resposta da API:
// return {
//     temperature: response.data.current.temperature
// };

// Isso fazia com que a temperatura viesse como undefined,
// pois o campo correto é "current_weather".

const axios = require("axios");

module.exports = async function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    const response = await axios.get(url);

    // Após rodar os testes e identificar o erro,
    // eu corrigi o parsing do JSON para o campo correto

    return {
        temperature: response.data.current_weather.temperature
    };
};

