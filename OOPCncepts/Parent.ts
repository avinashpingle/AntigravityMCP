

export class Parent {
    a: number = 10

    m1() {
        console.log("I am m1 of parent")
        console.log(this.a)
    }

    x = function () {
        console.log("I am anonymous function")
    }
}