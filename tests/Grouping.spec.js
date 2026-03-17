const {test, expect} = require('@playwright/test');

test.beforeAll(async()=>{
    console.log('this is beforeAll Hook')
})

test.afterAll(async()=>{
    console.log('this is afterAll Hook')
})

test.beforeEach(async()=>{
    console.log('this is beforeEach Hook')
})

test.afterEach(async()=>{
    console.log('this is afterEach Hook')
})


//grouping

test.describe.only('Group1', ()=>{  //only - agar only lekh do toh wahi wala group run hoga

    test('Test1', async ({page}) => {
   console.log('this is test 1')
})

test('Test2', async ({page}) => {
    console.log('this is test 2')
   })

})

test.describe('Group2', ()=>{ 

test('Test3', async ({page}) => {
    console.log('this is test 3')
})

test('Test4', async ({page}) => {
    console.log('this is test 4')
  })

})