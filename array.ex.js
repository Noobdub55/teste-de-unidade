///Dado um array numérico qualquer sem valores repetidos, descubra qual é o índice do maior valor e o índice do menor valor.
function indicesMaiorMenor(arr) {
  let indiceMaior = 0;
  let indiceMenor = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[indiceMaior]) {
      indiceMaior = i;
    }
    if (arr[i] < arr[indiceMenor]) {
      indiceMenor = i;
    }
  }

  return {
    indiceMaior,
    indiceMenor
  };
}

module.exports = indicesMaiorMenor;

const numeros = [40, 20, 5, 58, 12];
console.log(indicesMaiorMenor(numeros));