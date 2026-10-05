import Link from 'next/link';
import JournalIntro from '../components/commonComponents/JournalIntro';
import products from '../../../public/data/products.json';
export const metadata = { title: 'Hotel supplies catalogue', robots: { index: false, follow: true } };
export default function Products() {
 return <section className="catalog-page container"><JournalIntro eyebrow="The hospitality collection" title={<>Small details.<br /><em>A thoughtful stay.</em></>} description="Browse guest essentials, product specifications and indicative prices. Contact us to confirm availability and current details before making arrangements." /><div className="catalog-grid">{products.map((product, index) => <article className="catalog-card" key={product.id}><span className="catalog-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><p className="site-eyebrow">{product.category}</p><h2>{product.name}</h2><p>{product.description}</p><p className="catalog-price">{product.price_range}</p><Link className="site-button secondary" href={`/products/productList/${product.id}`}>View specifications <span aria-hidden="true">↗</span></Link></article>)}</div></section>;
}
