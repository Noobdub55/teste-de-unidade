const indicesMaiorMenor = require('./array.ex.js');

describe('indicesMaiorMenor', () => {
  test('retorna os índices corretos do maior e menor número', () => {
    const numeros = [40, 20, 5, 58, 12];
    expect(indicesMaiorMenor(numeros)).toEqual({ indiceMaior: 3, indiceMenor: 2 });
  });

  test('funciona com números negativos', () => {
    const numeros = [-10, -50, -3, -20];
    expect(indicesMaiorMenor(numeros)).toEqual({ indiceMaior: 2, indiceMenor: 1 });
  });

  test('funciona com array de um elemento', () => {
    const numeros = [42];
    expect(indicesMaiorMenor(numeros)).toEqual({ indiceMaior: 0, indiceMenor: 0 });
  });

  test('funciona com números repetidos', () => {
    const numeros = [5, 5, 5];
    expect(indicesMaiorMenor(numeros)).toEqual({ indiceMaior: 0, indiceMenor: 0 });
  });
});

///
