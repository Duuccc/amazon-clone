import { FormatCurrency } from "../scripts/utils/money.js";

if(FormatCurrency(2095) === '20.95'){
    console.log('Test 1 passed');
}else{
    console.log('Test 1 failed');   
}

if(FormatCurrency(0) === '0.00'){
    console.log('Test 2 passed');
}else{
    console.log('Test 2 failed');   
}

if(FormatCurrency(2000.5) === '20.01'){
    console.log('Test 3 passed');
}else{
    console.log('Test 3 failed');
}