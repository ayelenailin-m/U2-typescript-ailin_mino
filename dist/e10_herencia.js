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
    getMake() {
        return this.make;
    }
}
class ElectricCar extends Car {
    batteryLife;
    constructor(make, batteryLife) {
        super(make);
        this.batteryLife = batteryLife;
    }
    charge() {
        console.log("El coche se está cargando...");
    }
}
let tesla = new ElectricCar("Tesla", 100);
tesla.drive();
tesla.charge();
//# sourceMappingURL=e10_herencia.js.map