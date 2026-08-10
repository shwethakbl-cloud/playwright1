const {test, expect, request } = require("@playwright/test");

//instead of @web we have to give @api 
test("@api Get Request - Fetch Users",async({request})=>{
    const response = await request.get("https://jsonplaceholder.typicode.com/users");
    expect(response.ok()).toBeTruthy() //asssertion
    const body = await response.json()
    expect(body.length).toBeGreaterThan(0);
    console.log(body[0].name)
})

test("@api Post Request - Create User", async({request})=>{
    const response = await request.post("https://jsonplaceholder.typicode.com/users",{
       data:{
        name : "Jhon Doe",
        email : "jhon@gmail.com",
        username: "jhon"
       }
        })
        expect(response.status()).toBe(201)
        const responseBody = await response.json()
        expect(responseBody.name).toBe("Jhon Doe")
        console.log(responseBody)
})