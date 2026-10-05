import Link from 'next/link';
import { notFound } from 'next/navigation';
import products from '../../../../../public/data/products.json';
type Props = { params: Promise<{ productsid: string }> };
export function generateStaticParams() { return products.map(product => ({ productsid: String(product.id) })); }
export async function generateMetadata({ params }: Props) {
 const { productsid } = await params;
 const product = products.find(item => String(item.id) === productsid);
 if (!product) notFound();
 return { title: product.name, description: product.description, robots: { index: false, follow: true } };
}
export default async function Product({ params }: Props) {
 const { productsid } = await params;
 const product = products.find(item => String(item.id) === productsid);
 if (!product) notFound();
 return <section className="utility-page"><article className="utility-card"><Link href="/products">Back to catalogue</Link><p className="site-eyebrow mt-4">{product.category}</p><h1>{product.name}</h1><p>{product.description}</p><h2 className="h4 text-start">Product specifications</h2><ul className="catalog-features">{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul><dl className="catalog-specs"><div><dt>Material</dt><dd>{product.material}</dd></div><div><dt>Custom logo</dt><dd>{product.custom_logo ? 'Listed as available' : 'Not available'}</dd></div><div><dt>Indicative price</dt><dd>{product.price_range}</dd></div></dl><p>Confirm specifications, pricing and availability by email.</p><a className="site-button" href={`mailto:info@goexploremaharashtra.in?subject=${encodeURIComponent('Product enquiry: ' + product.name)}`}>Enquire by email</a></article></section>;
}
