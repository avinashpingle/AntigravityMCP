

//Named function, No argument
function drawPyramidPattern() {

}

//add(int x, int y)
//Function with compulsory paratmeter
function add(x: number, y: boolean) {

}

//Function with optional parameters
function optionalParam(name: string, email?: string) { //undefined
    console.log(email)
}

//Function with default parameters
function createEmployee(name: string, empId: string = "e1234") { //e1234
    console.log(empId)
}

//Anonymous Function
//Function is one of the data types, Reference Data Type
let x = function () {
    console.log("Anonymous function")
}

//Arrow Function
let y = (a: number, b: number = 67): number => 10



function m1(a: number | string): number { //Combination of parameters
    return 10;
}

function multiply(a: number, b: number): any {
    let result = a * b
    return result;
    //named
}
export { }