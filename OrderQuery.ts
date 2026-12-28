import Order from "./order.ts"
import type { OrderStatus } from "./order.ts"
import type OrderRepository from "./OrderRepository.ts"

class OrderQuery {
  private orders: Order[]

  constructor(orders: Order[]) {
    this.orders = orders
  }

  get() {
    return this.orders
  }

  withStatus(status: OrderStatus) {
    this.orders = this.orders.filter(order => order.status === status)
    return this
  }

  limit(count: number) {
    this.orders = this.orders.slice(0, count)
    return this
  }
}

export default OrderQuery
