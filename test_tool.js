const { convertToGole } = require('./tool');

const testCases = ['0', '12', '99', '100', '12345', '1234.56', '-42', '', 'abc'];

console.log('--- Running Gole Conversion Tool Tests ---\n');
for (const tc of testCases) {
  console.log(`Input: "${tc}"`);
  console.log(JSON.stringify(convertToGole(tc), null, 2));
  console.log('-----------------------------------------');
}