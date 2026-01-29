import {formatCurrency} from '../../scripts/utils/money.js';

console.log('test suite: formatCurrency');

console.log('coverts cents into dollars');

if(formatCurrency(2095) === '20.95')
{
    console.log('passed');
}
else{
    console.log('failed');
}

console.log('works with 0');


if(formatCurrency(0)==='0.00'){
    console.log('passsed 1');
}
else{
    console.log('not 1');
}

if(formatCurrency(20.95) === '20.95')
{
    console.log('passed 2');
}
else{
    console.log('failed 2');

}

console.log('rounds to nearest cent');

if(formatCurrency(2000.4) === '20.00')
{
    console.log('passed');
}
else{
    console.log('failed');

}

console.log('negative values');
if(formatCurrency(-20.360)==='20.36')
{
    console.log('passed');
}
else{
    console.log('not passed');
}