import Order from "./order.ts"
import type OrderRepository from "./OrderRepository.ts"

class InMemoryOrderRepository implements OrderRepository {
  private orders: Map<string, Order>

  constructor() {
    this.orders = new Map()
  }

  save(order: Order) {
    this.orders.set(order.id, order)
  }

  findAll() {
    return [...this.orders.values()]
  }

  findById(id: string): Order | undefined {
    return this.orders.get(id)
  }
}

export default InMemoryOrderRepository
