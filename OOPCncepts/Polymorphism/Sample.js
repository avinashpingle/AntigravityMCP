export class Sample {
    //Object obj = 10
    // Object obj = "Hello"
    add(a, b, c) {
        if (c === undefined)
            return a + b;
        else
            return a + b + c;
    }
}
let s = new Sample();
console.log(s.add(5, 6));
console.log(s.add(5, 6, 7));
