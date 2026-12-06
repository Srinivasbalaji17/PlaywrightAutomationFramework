import {test,expect} from "@playwright/test"
let AUTH_TOKEN = {'Authorization':'gorest_Yn0RhU6uh1bh3Xp4Emzkzfp5dj9JrLW5VWWCd45jjao19Yx4z'}

test('Fetch all user from GOREST',async({request})=>
{
    let response = await request.get("https://gorest.co.in/public/v2/users",{headers:AUTH_TOKEN});

    console.log(response);

    let responseBody = await response.json();

    console.log("Print JSON Body of Response :" + responseBody);
    
})

test('Fetch single user from GOREST',async({request})=>
{
    let response = await request.get("https://gorest.co.in/public/v2/users/8724251",{headers:AUTH_TOKEN});

    console.log(response);

    let responseBody = await response.json();

    console.log("Print JSON Body of Response :" + responseBody);

    console.log("Print Ststus code :"+response.status());

    console.log("Print status message :"+response.statusText());
    
})


test('Create a new user from GOREST',async({request})=>
{

    let userData = {
        "name" : "Srinivas Boopathy",
        "email" : `srinivas${Date.now()}@gmail.com`,
        "gender" : "male",
        "status" : "Active"
    }

    let response = await request.post("https://gorest.co.in/public/v2/users",
                                    {headers:AUTH_TOKEN, data:userData});

    
    let responseBody = await response.json();

    console.log("Print JSON Body of Response :" + responseBody);

    console.log("Print Ststus code :"+response.status());

    console.log("Print status message :"+response.statusText());
    
})

test('Update one particuler Data',async({request})=>
{

    let userData = {
        "name" : "Srinivas Balaji",
        "email" : `srinivas${Date.now()}@gmail.com`,
        "gender" : "male",
        "status" : "Active"
    }

    let response = await request.put("https://gorest.co.in/public/v2/users/8724251",
                                    {headers:AUTH_TOKEN, data:userData});

    
    let responseBody = await response.json();

    console.log("Print JSON Body of Response :" + responseBody);

    console.log("Print Ststus code :"+response.status());

    console.log("Print status message :"+response.statusText());
    
})

test('Delete one user from GOREST',async({request})=>
{
    let response = await request.delete("https://gorest.co.in/public/v2/users/8724251",{headers:AUTH_TOKEN});

    console.log(response);

     console.log("Print Ststus code :"+response.status());

    console.log("Print status message :"+response.statusText());
    
})


