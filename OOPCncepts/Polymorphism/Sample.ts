export class Sample {

    add(a: number, b: number): void; //Signature
    add(a: number, b: number, c: number): void;
    add(a: number, b: number, c: string): void;

    add(a: number, b: number, c?: number | string) {
        //Implementation
    }


    addTwoNumbers(a: boolean, b: number, c?: string) {
        console.log("Hello World")
    }





}


let s = new Sample()
console.log(s.add(5, 6))
console.log(s.add(5, 6, 7))