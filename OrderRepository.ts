import Order from "./order.ts"

interface OrderRepository {
  save(order: Order): void,
  findById(id: string): Order | undefined,
  findAll(): Order[],
}

export default OrderRepository
