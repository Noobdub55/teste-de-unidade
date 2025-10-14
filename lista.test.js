const somaMultiplos5ou7 = require('./lista.ex.js');

describe('somaMultiplos5ou7', () => {
  test('soma os múltiplos de 5 ou 7 abaixo de 10', () => {
    expect(somaMultiplos5ou7(10)).toBe(5 + 7); 
  });

  test('soma os múltiplos de 5 ou 7 abaixo de 20', () => {
    expect(somaMultiplos5ou7(20)).toBe(5 + 7 + 10 + 14 + 15); 
  });

  test('soma os múltiplos de 5 ou 7 abaixo de 1000', () => {
    expect(somaMultiplos5ou7(1000)).toBe(156361); 
  });
});
