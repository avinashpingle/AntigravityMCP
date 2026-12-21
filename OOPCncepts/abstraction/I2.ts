import { I1 } from "./I1";

export interface I2 {
    m1(): void;
    m3(): void;
    m4(): void;
    m5(): void;
}


class Child implements I1, I2 {
    m1(): void {
        throw new Error("Method not implemented.");
    }
    m3(): void {
        throw new Error("Method not implemented.");
    }
    m4(): void {
        throw new Error("Method not implemented.");
    }
    m5(): void {
        throw new Error("Method not implemented.");
    }

    m2(): void {
        throw new Error("Method not implemented.");
    }


}