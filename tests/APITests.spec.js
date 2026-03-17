const { test, expect } = require('@playwright/test');
var userid;

test.only('GET users', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log(body);
});


test('Create user', async({request}) => {
 const response = await request.post('https://jsonplaceholder.typicode.com/users',
    {
        data:{ "name":"Kumar", "job":"trainer" },
        headers:{ "Accept":"application/json" }
    })

  console.log(await response.json())
  expect(response.status()).toBe(201)

  var res=await response.json()
  userid=res.userid
})


test('Upate user', async({request}) => {
    const response = await request.put(`https://jsonplaceholder.typicode.com/users/${userid}`,
    {
        data:{ "name":"Kumar", "job":"engineer" },
        headers:{ "Accept":"application/json" }
    }
  )
  console.log(await response.json())
  expect(response.status()).toBe(200)
})


test('Delete user', async({request}) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/users/'+userid)
    expect(response.status()).toBe(204)
})


    

    