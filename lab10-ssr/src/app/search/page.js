export default async function SearchPage({ searchParams }) {
  const query = searchParams.q || "";

  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h1>Search</h1>
      <p>Query: {query}</p>

      {filtered.map(p => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.price}$</p>
        </div>
      ))}
    </div>
  );
}