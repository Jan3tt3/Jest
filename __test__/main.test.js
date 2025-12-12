const {add, namesToUpper}= require('../js/main');

describe('test for learning', () =>{
    it('Should add two numbers', () =>{
    expect(add(1, 2)).toBe(3);
});
    it('Should convert all names to Uppercase', () =>{
        const originalNames=["Juan", "Pedro", "Maria"];
        const expectedNames=["JUAN", "PEDRO", "MARIA"];
        expect(namesToUpper(originalNames)).toEqual(expectedNames);
    })
});
