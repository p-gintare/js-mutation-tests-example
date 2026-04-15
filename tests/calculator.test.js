import {expect, test} from 'vitest'
import {add, subtract, multiply, divide} from '../src/calculator'


test.describe("Calculator tests", () => {
    test('add 2 + 2 to equal 4', () => {
        expect(add(2, 2)).toBe(4);
    });

    test.each([
        {number1: 0, number2: 1, expectedResult: 0},
        {number1: 2, number2: 2, expectedResult: 4}
    ])("multiply $number1 * $number2 equals $expectedResult", ({number1, number2, expectedResult}) => {
        expect(multiply(number1, number2)).toBe(expectedResult);
    });

    test("divide 100 / 1 equal 100", () => {
        expect(divide(100, 1)).toBe(100);
    });

    test("subtract 2 - 2 equal 0", () => {
        expect(subtract(2, 2)).toBe(0);
    });
});


