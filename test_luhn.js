import { validateLuhn, maskCardNumber } from '../src/utils/luhnValidator.js';

console.log('Testing maskCardNumber:');
console.log('1234-5678-9012-3456 ->', maskCardNumber('1234-5678-9012-3456'));
console.log('4532123456788901 ->', maskCardNumber('4532123456788901'));

console.log('\nTesting validateLuhn:');
// Valid Luhn numbers
console.log('Valid Number (79927398713) ->', validateLuhn('79927398713'));
console.log('Valid Number (49927398716) ->', validateLuhn('49927398716'));

// Invalid Luhn numbers
console.log('Invalid Number (79927398714) ->', validateLuhn('79927398714'));

// Alphanumeric case
console.log('Alphanumeric (ABCD-1234) ->', validateLuhn('ABCD-1234'));
console.log('Alphanumeric Length 19 (A1B2-C3D4-E5F6-7890) ->', validateLuhn('A1B2-C3D4-E5F6-7890'));
