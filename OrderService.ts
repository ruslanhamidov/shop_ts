import Order from "./order.ts";
import Email from "./email.ts";
import Money from "./money.ts";
import OrderItem from "./orderItem.ts";
import type OrderRepository from "./OrderRepository.ts";

class OrderService {
  private orderRepo: OrderRepository

  constructor(repo: OrderRepository) {
    this.orderRepo = repo
  }

  create(id: string, email: string, currency: string) {
    if (this.orderRepo.findById(id)) {
      throw new Error(`Order with ${id} already exists`)
    }
    const order = new Order(id, new Email(email), currency)
    this.orderRepo.save(order)
    return order
  }

  addItem(id: string, name: string, price: number, quantity: number) {
    const order = this.getOrder(id)
    order.addItem(new OrderItem(name, new Money(price, order.currency), quantity))
    this.orderRepo.save(order)
  }

  pay(id: string) {
    const order = this.getOrder(id)
    order.pay()
    this.orderRepo.save(order)
  }

  ship(id: string) {
    const order = this.getOrder(id)
    order.ship()
    this.orderRepo.save(order)
  }

  cancel(id: string) {
    const order = this.getOrder(id)
    order.cancel()
    this.orderRepo.save(order)
  }

  private getOrder(id: string) {
    const order = this.orderRepo.findById(id)
    if (!order) {
      throw new Error(`No order with ID: ${id}`)
    }
    return order
  }
}

export default OrderService
