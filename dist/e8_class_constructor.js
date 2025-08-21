"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    constructor(make) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a ${this.make}`);
    }
}
let myCar = new Car("Ford");
myCar.drive();
//# sourceMappingURL=e8_class_constructor.js.map