const { sumArray, countWords, findMax, isDivisible } = require("../js/functions.js");

describe('test for learning', () =>{
    test('Should be all positives values in the array', () =>{
        const positiveNumbers=[1,2,3,4,5];
        const result = sumArray(positiveNumbers);
        const expectedTotal = 15;
        expect(result).toBe(expectedTotal);
    });
    test("suma números negativos", () => {
        const negativeNumbers=[-1,-2,-3,-4,-5];
        const result = sumArray(negativeNumbers);
        const expectedTotal = -15;
        expect(result).toBe(expectedTotal);
    });

    test("retorna 0 si el array está vacío", () => {
        expect(sumArray([])).toBe(0);
    });

    test("funciona correctamente cuando el arreglo incluye 0", () => {
    expect(sumArray([0, 1, 2, 3])).toBe(6);
    });

});


describe("countWords", () => {
  
  test("Prueba con una cadena de texto normal", () => {
    expect(countWords("Hola mundo desde Jest")).toBe(4);
  });

  test("Prueba con una cadena con espacios al inicio y final", () => {
    expect(countWords("   Hola mundo   ")).toBe(2);
  });

  test("Prueba con una cadena vacía (debe retornar 0)", () => {
    expect(countWords("")).toBe(0);
  });

  test("Prueba con una cadena con espacios consecutivos entre palabras", () => {
    expect(countWords("Hola   mundo   desde   Jest")).toBe(4);
  });

});

describe("findMax", () => {

  test("Prueba con un arreglo de números positivos", () => {
    expect(findMax([1, 5, 3, 10, 2])).toBe(10);
  });

  test("Prueba con un arreglo de números negativos", () => {
    expect(findMax([-1, -5, -3, -10])).toBe(-1);
  });

  test("Prueba con un arreglo vacío (debe retornar null)", () => {
    expect(findMax([])).toBeNull();
  });

  test("Prueba con un arreglo donde todos los números son iguales", () => {
    expect(findMax([7, 7, 7, 7])).toBe(7);
  });

});

describe("isDivisible", () => {
  
  test("Prueba con números divisibles", () => {
    expect(isDivisible(10, 2)).toBe(true);
    expect(isDivisible(15, 5)).toBe(true);
  });

  test("Prueba con números no divisibles", () => {
    expect(isDivisible(10, 3)).toBe(false);
    expect(isDivisible(7, 2)).toBe(false);
  });

  test("Prueba con el divisor siendo 0 (debe retornar un mensaje de error)", () => {
    expect(isDivisible(10, 0)).toBe("No se puede dividir entre cero");
  });

  test("Prueba con números negativos como entrada", () => {
    expect(isDivisible(-10, 2)).toBe(true);  
    expect(isDivisible(10, -3)).toBe(false); 
    expect(isDivisible(-15, -5)).toBe(true); 
  });

});


