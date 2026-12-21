

export class Employee {

    m1() {
        console.log("I am m1")
    }

    //Anonymous Function
    x = function () {
        console.log("Anonymous function")
    }
    y = () => {
        this.m1();
    };

}

let e = new Employee();
let p = e.x
e.x()
p();

let q = e.y
e.y()
q()



