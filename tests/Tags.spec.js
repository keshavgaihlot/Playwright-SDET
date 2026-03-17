const {test, expect} = require('@playwright/test');

test('test1@sanity', async ({page})=> {
   console.log("This is test 1");
})

test('test2@sanity', async ({page})=> {
   console.log("This is test 2");
})

test('test3@reg', async ({page})=> {
   console.log("This is test 3");
})

test('test4@reg', async ({page})=> {
   console.log("This is test 4");
})

test('test5@sanity@reg', async ({page})=> {
   console.log("This is test 5");
})

//npx playwright test --grep sanity(fast=tagname lekho)
//npx playwright test tests/Tags.spec.js --project chromium --grep @sanity@reg - dono ke liye yeh lekho
//sirf sanity ko he krna hai toh - npx playwright test tests/Tags.spec.js --project chromium --grep sanity --grep-invert reg