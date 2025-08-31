import styles from "./blog.module.scss";
import Link from 'next/link'
import BaseInput from "../components/base-input/BaseInput";
interface Data {
  id: string;
  name: string;
  price: number;
  stock: string;
  brand: string;
}
export default async function Blog() {
  const data = await fetch('https://api.vercel.app/products')
  const posts = await data.json()
  return (
    <>
      <BaseInput size='small' placeholder='small' />
      <BaseInput size='medium' placeholder='medium' />
      <BaseInput size='large' placeholder='large' />
      <Link href="/">Back</Link>
      <ul className={styles['blog-container']}>
        {
          posts.map((post: Data, index: number) => {
            return (
              <li className={styles.li} key={index}>
                <span>{post.id}</span>
                <span>{post.name}</span>
                <span>{post.price}</span>
                <span>{post.stock}</span>
                <span>{post.brand}</span>
              </li>
            )
          })
        }
      </ul>
    </>
  );
}
