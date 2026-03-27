const getIrrigationAdvice = require('./irrigationRule');

describe('Regras de Irrigação', () => {

    test('Temperatura 35 → Irrigação URGENTE', () => {
        expect(getIrrigationAdvice(35)).toBe("Irrigação URGENTE");
    });

    test('Temperatura 25 → Irrigação moderada', () => {
        expect(getIrrigationAdvice(25)).toBe("Irrigação moderada");
    });

    test('Temperatura 10 → Não irrigar', () => {
        expect(getIrrigationAdvice(10)).toBe("Não irrigar");
    });

});