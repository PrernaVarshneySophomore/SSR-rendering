import ProductCard from "../components/ProductCard";

export default function Home({ products }) {
  return (
    <div className="grid-container">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}

// Server-side rendering
export async function getServerSideProps() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
  const products = await res.json();

  return {
    props: { products }, // passed to the page component as props
  };
}
