import Email from "./email.ts"
import OrderItem from "./orderItem.ts"
import Money from "./money.ts"

export type OrderStatus = 'new' | 'paid' | 'shipped' | 'cancelled'

const orderRules: Record<OrderStatus, OrderStatus[]> = {
  new: ['paid', 'cancelled'],
  paid: ['shipped', 'cancelled'],
  shipped: [],
  cancelled: []
}

class Order {
  readonly id: string
  readonly email: Email
  readonly currency: string
  private items: OrderItem[]
  private _status: OrderStatus

  constructor(id: string, email: Email, currency: string) {
    this.id = id
    this.email = email
    this.currency = currency
    this.items = []
    this._status = 'new'
  }

  addItem(item: OrderItem) {
    if (this._status !== 'new') {
      throw new Error('Order should be new')
    }
    if (this.currency !== item.price.currency) {
      throw new Error("Item is not the same currency")
    }
    this.items.push(item)
  }

  total() {
    let sum = new Money(0, this.currency)
    for (let orderItem of this.items) {
      sum = sum.add(orderItem.total())
    }
    return sum
  }

  equals(order: Order): boolean {
    return this.id === order.id
  }

  pay() {
    if (this.items.length === 0) {
      throw new Error("No item is added")
    }
    this.changeStatus('paid')
  }

  cancel() {
    this.changeStatus('cancelled')
  }

  ship() {
    this.changeStatus('shipped')
  }

  get status() {
    return this._status
  }

  private changeStatus(next: OrderStatus) {
    if (!orderRules[this._status].includes(next)) {
      throw new Error(`Cannot change status from ${this._status} to ${next}`)
    }
    this._status = next
  }
}

export default Order
