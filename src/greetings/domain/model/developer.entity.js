export class Developer{
    #firstName;
    #lastName;

    constructor(fistName, lastName){
        this.#firstName = fistName?.trim()||"";
        this.#lastName = lastName?.trim()||"";
    }

    get firstName(){return this.#firstName;}
    get lastName(){return this.#lastName;}
    get fullName(){
        return this.#firstName && this.#lastName.trim()
            ? `${this.#firstName} ${this.#lastName}`. trim()
            : "Unknown";
    }


}