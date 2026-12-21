export class Student {

    private rollNumber: number | undefined
    private name: string | undefined
    private marks: number | undefined

    public setRollNumber(rollNumber: number) {
        //50 -> range 1 to 50
        if (rollNumber >= 1 && rollNumber <= 50) {
            this.rollNumber = rollNumber
        } else {
            console.log("Invalid roll number: " + rollNumber)
        }
    }

    public getRollNumber(): number | undefined {
        if (this.rollNumber == undefined) {
            console.log("Please set roll number first")
            return undefined
        }
        return this.rollNumber
    }

}

//Loose Encapsulation