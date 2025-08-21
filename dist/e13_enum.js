"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Color;
(function (Color) {
    Color["Red"] = "Red";
    Color["Green"] = "Green";
    Color["Blue"] = "Blue";
})(Color || (Color = {}));
function showColor(color) {
    return `El color es: ${color}`;
}
console.log(showColor(Color.Green));
//# sourceMappingURL=e13_enum.js.map