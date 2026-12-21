"use strict";
async function caller() {
    let v = await myFunction();
    console.log("Value = " + v);
}
async function myFunction() {
    let value = "";
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Success");
            value = "Hello";
        }, 5000);
    });
    await promise;
    return value;
}
caller();
