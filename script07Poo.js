class Temperatura {
  constructor(celsius) {
    this.celsius = celsius
  }

  paraFahrenheit() {
    return (this.celsius * 9/5) + 32
  }
}


const temperatura = new Temperatura(25)

console.log("Celsius:", temperatura.celsius)
console.log("Fahrenheit:", temperatura.paraFahrenheit())