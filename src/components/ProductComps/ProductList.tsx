import { useContext } from "react";
import type { Product } from "../../interfaces/product";
import ProductItem from "./ProductItem";
import { CurrencyContext } from "../../contexts/CurrencyContext";

function ProductList() {
	const context = useContext(CurrencyContext);
	const products: Product[] = [
		{
			name: "Sample Product 1",
			price: 2000,
			details: "This is a sample product description.",
		},
		{
			name: "Sample Product 2",
			price: 5550,
			details: "This is a sample product description.",
		},
		{
			name: "Sample Product 3",
			price: 4300,
			details: "This is a sample product description.",
		},
		{
			name: "Sample Product 4",
			price: 9000,
			details: "This is a sample product description.",
		},
		{
			name: "Sample Product 5",
			price: 700,
			details: "This is a sample product description.",
		},
	];

	const allinall = products.reduce((total, acc) => total + acc.price, 0);
	const allC = context.format(allinall);

	return (
		<>
			<div>
				<h1>Products</h1>

				<h2>All in all: {allC}</h2>
				<div className="product-list d-flex flex-wrap gap-3">
					{products.map((product, index) => (
						<ProductItem key={index} product={product} />
					))}
				</div>
			</div>
		</>
	);
}
export default ProductList;
