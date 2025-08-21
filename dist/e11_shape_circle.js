"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
}
let circle = new Circle(5);
console.log("Área del círculo:", circle.area());
//# sourceMappingURL=e11_shape_circle.js.map