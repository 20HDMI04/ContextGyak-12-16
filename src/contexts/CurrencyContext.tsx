import { createContext, useState, type ReactNode } from "react";

const defaultContext = {
	currentCurrency: "HUF",
	supportedCurrencies: ["HUF", "USD", "EUR"],
	changeCurrency: () => {},
	format: () => "",
};

interface CurrencyContextProps {
	currentCurrency: string;
	supportedCurrencies: string[];
	changeCurrency: (newCurrency: string) => void;
	format: (valueHuf: number) => string;
}

export const CurrencyContext =
	createContext<CurrencyContextProps>(defaultContext);

export const CurrencyProvider = (props: { children: ReactNode }) => {
	const supportedCurrencies = ["HUF", "USD", "EUR"];
	const [currentCurrency, setCurrentCurrency] = useState("HUF");

	function changeCurrency(newCurrency: string) {
		const filtered = supportedCurrencies.filter((e) => e === newCurrency);
		if (filtered.length != 0) {
			setCurrentCurrency(filtered[0]);
		} else {
			throw new Error("The chosen currency is not available!");
		}
	}

	function format(valueHuf: number): string {
		switch (currentCurrency) {
			case "USD":
				return `${(valueHuf * 0.0031).toFixed(2)} $`;
			case "EUR":
				return `${(valueHuf * 0.0026).toFixed(2)} €`;
			default:
				return `${valueHuf} Ft`;
		}
	}

	const contextValue = {
		supportedCurrencies: supportedCurrencies,
		currentCurrency: currentCurrency,
		changeCurrency: changeCurrency,
		format: format,
	};

	return (
		<CurrencyContext.Provider value={contextValue}>
			{props.children}
		</CurrencyContext.Provider>
	);
};
