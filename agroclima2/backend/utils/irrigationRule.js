// Antes da correção, eu tinha implementado a lógica de forma incorreta.
// Eu havia invertido as regras de irrigação, ficando assim:

// if (temp > 30) return "Irrigação moderada";
// if (temp >= 20) return "Não irrigar";
// return "Irrigação URGENTE";

// Isso causava erro em todos os cenários de teste:
// - Temperaturas altas estavam retornando "moderada"
// - Temperaturas médias estavam retornando "não irrigar"
// - Temperaturas baixas estavam retornando "urgente"

// Após criar e rodar os testes unitários, identifiquei que toda a lógica estava invertida.
// Então corrigi as condições conforme a regra correta do sistema:

module.exports = function getIrrigationAdvice(temp) {

    // Agora eu verifico corretamente:
    // Temperatura acima de 30 → Irrigação URGENTE
    if (temp > 30) return "Irrigação URGENTE";

    // Temperatura entre 20 e 30 → Irrigação moderada
    if (temp >= 20) return "Irrigação moderada";

    // Temperatura abaixo de 20 → Não irrigar
    return "Não irrigar";
};

