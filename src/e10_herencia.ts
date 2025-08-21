class Car {
  constructor(private make: string) {}

  drive(): void {
    console.log(`Driving a ${this.make}`);
  }

  getMake(): string {
    return this.make;
  }
}

class ElectricCar extends Car {
  batteryLife: number;

  constructor(make: string, batteryLife: number) {
    super(make);
    this.batteryLife = batteryLife;
  }

  charge(): void {
    console.log("El coche se está cargando...");
  }
}

let tesla = new ElectricCar("Tesla", 100);
tesla.drive();
tesla.charge();
