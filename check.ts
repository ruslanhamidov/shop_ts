import InMemoryOrderRepository from "./InMemoryOrderRepository.ts";
import OrderService from "./OrderService.ts";
import OrderQuery from "./OrderQuery.ts";
import LoggingOrderRepository from "./LoggingOrderRepository.ts";

const repo = new InMemoryOrderRepository();
const logger = new LoggingOrderRepository(repo)
const service = new OrderService(logger);

// три заказа, в каждом по товару
service.create('1', 'ali@mail.com', 'AZN');
service.addItem('1', 'Чай', 1000, 2);

service.create('2', 'vali@mail.com', 'AZN');
service.addItem('2', 'Кофе', 1500, 1);

service.create('3', 'leyla@mail.com', 'AZN');
service.addItem('3', 'Сахар', 500, 3);

// №1 остаётся новым, №2 и №3 оплачены
service.pay('2');
service.pay('3');

console.log('всего:', new OrderQuery(repo.findAll()).get().length);                         // 3
console.log('оплачено:', new OrderQuery(repo.findAll()).withStatus('paid').get().length);   // 2

const a = new OrderQuery(repo.findAll()).withStatus('paid').limit(1).get();
const b = new OrderQuery(repo.findAll()).limit(1).withStatus('paid').get();

console.log('a:', a.length); // ?
console.log('b:', b.length); // ?
