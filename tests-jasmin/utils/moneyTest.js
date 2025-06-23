import {formatCurrency} from '../../scripts/utils/money.js';

describe('test suite: foramtCurrency',()=>{
    it('coverts cents into dollars',()=>{
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('checks for zero',()=>{
        expect(formatCurrency(0)).toEqual('0.00');
    });

    it('rounds to nearest cent 4',()=>{
        expect(formatCurrency(2000.4)).toEqual('20.00');
    });

    it('rounds to nearest cent 5',()=>{
        expect(formatCurrency(2000.5)).toEqual('20.01');
    });

    it('rounds to nearest cent 1.4',()=>{
        expect(formatCurrency(2001.6)).toEqual('20.02');
    });
});