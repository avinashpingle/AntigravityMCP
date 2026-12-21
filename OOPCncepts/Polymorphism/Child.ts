import { Parent } from './Parent'


export class Child extends Parent {

    add(a: number, b: number, c?: number): any {
        a = a / 2
        b = b / 2
        if (c === undefined)
            c = 7
        return a + b + c
    }
}


let p = new Parent();
p.m1();