import { useContext } from "react";
import { CurrencyContext } from "../contexts/CurrencyContext";

function Header() {
	const context = useContext(CurrencyContext);
	const supportedCurrencies = context.supportedCurrencies;

	return (
		<nav className="navbar navbar-expand-lg navbar-white bg-dark">
			<div className="container">
				<a className="navbar-brand text-white" href="#">
					Webshop
				</a>
				<div>
					<label htmlFor="exampleFormControlSelect1">Currency</label>
					<select
						className="form-control"
						id="exampleFormControlSelect1"
						onChange={(e) => context.changeCurrency(e.target.value)}
					>
						{supportedCurrencies.map((currency) => (
							<option key={currency} value={currency}>
								{currency}
							</option>
						))}
					</select>
				</div>
				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarNav"
				>
					<span className="navbar-toggler-icon"></span>
				</button>
			</div>
		</nav>
	);
}

export default Header;
