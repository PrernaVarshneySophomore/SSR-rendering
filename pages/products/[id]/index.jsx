import styles from "../../../styles/ProductDetail.module.css";

export async function getServerSideProps({ params }) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${params.id}`
    );

    if (!res.ok) {
      return { props: { product: null } };
    }

    const product = await res.json();

    return {
      props: { product },
    };
  } catch (error) {
    return {
      props: { product: null },
    };
  }
}

export default function ProductDetailPage({ product }) {
  if (!product) {
    return <p className={styles.error}>Product not found</p>;
  }

  return (
    <div className={styles["product-detail-container"]}>
      <img src={product.image} alt={product.title} />

      <div className={styles["product-info"]}>
        <h1>{product.title}</h1>
        <p className={styles.description}>{product.description}</p>
        <p className={styles.price}>₹{product.price}</p>
        <button className={styles["buy-btn"]}>Add to Cart</button>
      </div>
    </div>
  );
}
