const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const axios = require('axios');

let balance, price, response;

Given('user has balance {int}', function (b) {
  balance = b;
});

Given('product price is {int}', function (p) {
  price = p;
});

When('the user sends order request', async function () {
  const res = await axios.post('http://localhost:3000/order', {
    balance,
    price
  });
  response = res.data.message;
});

Then('response should be {string}', function (expected) {
  assert.strictEqual(response, expected);
});
