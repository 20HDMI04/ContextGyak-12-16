import { useContext } from "react";
import type { Product } from "../../interfaces/product";
import { CurrencyContext } from "../../contexts/CurrencyContext";

interface ProductItemProps {
	product: Product;
}

function ProductItem({ product }: ProductItemProps) {
	const context = useContext(CurrencyContext);
	return (
		<div className="card">
			<div className="card-body">
				<h5 className="card-title">{product.name}</h5>
				<p className="card-text">{product.details}</p>
				<p className="card-text">
					<strong>{context.format(product.price)}</strong>
				</p>
			</div>
		</div>
	);
}
export default ProductItem;
