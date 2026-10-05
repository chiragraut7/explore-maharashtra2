import dishes from '../../../public/data/cuisine/list.json';
import CuisineClient from './CuisineClient';
export const metadata = { title: 'Maharashtrian cuisine', description: 'Explore regional dishes, ingredients and food traditions of Maharashtra.', alternates: { canonical: 'https://www.goexploremaharashtra.in/cuisine' } };
export default function Page() { return <CuisineClient initialDishes={dishes} />; }
