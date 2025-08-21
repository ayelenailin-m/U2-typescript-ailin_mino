"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    constructor(make) {
        this.make = make;
    }
    getMake() {
        return this.make;
    }
}
let myCar = new Car("Chevrolet");
console.log(myCar.getMake());
//# sourceMappingURL=e9_clase_privada.js.map