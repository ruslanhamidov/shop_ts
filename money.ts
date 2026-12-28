class Money {
  readonly amount: number
  readonly currency: string

  constructor(amount: number, currency: string) {
    if (amount < 0 || !Number.isInteger(amount)) {
      throw new Error("Amount is invalid")
    }
    this.amount = amount
    this.currency = currency
  }

  add(money: Money) {
    if (this.currency !== money.currency) {
      throw new Error("Both amounts should be same currency")
    }
    return new Money(this.amount + money.amount, this.currency)
  }

  multiply(num: number) {
    if (num < 0 || !Number.isInteger(num)) {
      throw new Error("Multiplier is invalid")
    }
    return new Money(this.amount * num, this.currency)
  }

  equals(money: Money): boolean {
    return this.amount === money.amount && this.currency === money.currency
  }
}

export default Money
