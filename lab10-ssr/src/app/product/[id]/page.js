import StockCounter from "../../components/StockCounter";
<StockCounter />


import { notFound } from "next/navigation";

export default async function ProductPage({ params }) {
  // 1. Ожидаем params (обязательно в новых версиях Next.js)
  const { id } = await params;

  const res = await fetch(`https://fakestoreapi.com/products/${id}`);

  // 2. Проверяем статус ответа
  if (!res.ok) {
    console.error(`Ошибка сервера: ${res.status}`);
    notFound();
  }

  // 3. Читаем текст ответа перед парсингом, чтобы избежать "Unexpected end..."
  const text = await res.text();
  
  if (!text) {
    console.error("API вернул пустой ответ");
    notFound();
  }

  const product = JSON.parse(text);

  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>{product.price}$</p>
    </div>
  );
}

