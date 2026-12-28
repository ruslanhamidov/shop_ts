import Money from "./money.ts"

class OrderItem {
  readonly name: string
  readonly price: Money
  readonly quantity: number

  constructor(name: string, price: Money, amount: number) {
    if (name === null || name === "") {
      throw new Error("Name must be specified")
    }
    if (amount <= 0 || !Number.isInteger(amount)) {
      throw new Error("Invalid amount")
    }
    this.name = name
    this.price = price
    this.quantity = amount
  }

  total(): Money {
    return this.price.multiply(this.quantity)
  }
}

export default OrderItem
