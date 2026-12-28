import type OrderRepository from "./OrderRepository.ts";
import Order from "./order.ts"

class LoggingOrderRepository implements OrderRepository {
  private repository: OrderRepository

  constructor(repo: OrderRepository) {
    this.repository = repo
  }

  save(order: Order) {
    console.log(`save ${order.id}`)
    this.repository.save(order)
  }

  findAll(): Order[] {
    console.log(`findAll`)
    return this.repository.findAll()
  }

  findById(id: string): Order | undefined {
    console.log(`findById ${id}`)
    return this.repository.findById(id)
  }
}

export default LoggingOrderRepository
