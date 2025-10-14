const mdc = require('./mdc.ex.js');

describe('Função mdc()', () => {
    test('deve retornar 2 para mdc(80, 6)', () => {
        expect(mdc(80, 6)).toBe(2);
    });

    test('deve retornar 1 para mdc(7, 3)', () => {
        expect(mdc(7, 3)).toBe(1);
    });

    test('deve retornar o próprio número quando ambos são iguais', () => {
        expect(mdc(9, 9)).toBe(9);
    });

    test('deve retornar o outro número quando um é múltiplo do outro', () => {
        expect(mdc(15, 5)).toBe(5);
    });

    test('deve lidar com valores invertidos (ordem diferente)', () => {
        expect(mdc(6, 80)).toBe(2);
    });
});
