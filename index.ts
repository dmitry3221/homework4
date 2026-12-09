// Тип для способа получения
type DeliveryMethod = "pickup" | "courier";

// Интерфейс заказа
interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

// Результат расчёта
interface CalculationResult {
  subtotal: number;
  deliveryCost: number;
  urgencyCost: number;
  total: number;
}

// Функция валидации (проверка на ошибки)
function validateOrder(order: Order): string | null {
  if (!order.name || order.name.trim() === "") {
    return "пустое название";
  }
  if (typeof order.price !== "number" || !Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }
  return null; // Ошибок нет
}

// Функция расчёта
function calculateOrder(order: Order): CalculationResult {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.delivery === "courier" ? 300 : 0;
  const urgencyCost = order.urgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyCost;

  return { subtotal, deliveryCost, urgencyCost, total };
}

// Функция вывода
function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }

  const result = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyCost} | итого: ${result.total}`
  );
}

// --- ПРОВЕРОЧНЫЕ СЦЕНАРИИ (4 заказа) ---

// 1. Набор стикеров
const order1: Order = { name: "Набор стикеров", price: 250, quantity: 4, delivery: "pickup", urgent: false };
printOrder(order1);

// 2. Футболка
const order2: Order = { name: "Футболка", price: 1200, quantity: 2, delivery: "courier", urgent: true };
printOrder(order2);

// 3. Значок (ошибочный заказ)
const order3: Order = { name: "Значок", price: 150, quantity: 0, delivery: "pickup", urgent: false };
printOrder(order3);

// 4. Плакат (ошибочный заказ)
const order4: Order = { name: "Плакат", price: -100, quantity: 1, delivery: "courier", urgent: false };
printOrder(order4);