class Car {
  private make: string;

  constructor(make: string) {
    this.make = make;
  }

  getMake(): string {
    return this.make;
  }
}

let myCar = new Car("Chevrolet");
console.log(myCar.getMake());
