/*There are 4 ways to create objects
    1. Using Object Type
*/

//First Way
//let kavita:Employee ->

let kavita = {
    rollNo: 10, //key: value
    name: "Avinash"
}

console.log(kavita.name)
//=========2. Inline Type ============
let madhu: {
    rollNumber: number,
    name: string
    marks: number
} = {
    rollNumber: 10,
    name: "Madhu",
    marks: 7.8
};

let latika: {
    rollNumber: number,
    name: string
    marks: number
} = {
    rollNumber: 12,
    name: "Latika",
    marks: 7.4,
    m1() {
        console.log("I am m1")
    }
};


latika.m1()

//========3. Using Type Alias==============

//number, boolean string, student
type student = { //My Own data type
    rollNumber: number,
    name: string,
    marks: number
}


let sankalp: student = {
    rollNumber: 34,
    name: "Sankalp",
    marks: 7.6
}

let tina: student = {
    rollNumber: 21,
    name: "Tina",
    marks: 5.6
}

console.log(tina.marks)





