const { somarDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

describe('Teste da Funcao de Soma', function () {

    it('A Funcao deve ser capaz de somar dois numeros positivos', function(){

        const resultadoSomaDeDoisValores = somarDoisNumeros(5,3);

        expect(resultadoSomaDeDoisValores).to.equal(8)

    });

    it('A funcao deve ser capaz de somar um numero positivo e um negativo', function(){

        const resultadoSomaDeDoisValores = somarDoisNumeros(50, -15);

        expect(resultadoSomaDeDoisValores).to.equal(35);

    });

});
