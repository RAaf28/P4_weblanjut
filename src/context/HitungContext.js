import React, { createContext, useContext, useState } from "react";

export const CounterContext = createContext();

export const CounterProvider = ({ children }) => {
	const [count, setCount] = useState(0);
	const [step, setStep] = useState(1);
	const [target, setTarget] = useState(10);
	const [history, setHistory] = useState([]);

	const addHistory = (text) => {
		setHistory((prev) => [text, ...prev].slice(0, 6));
	};

	const increment = () => {
		setCount((prev) => {
			const next = prev + step;
			addHistory(`Tambah ${step} jadi ${next}`);
			return next;
		});
	};

	const decrement = () => {
		setCount((prev) => {
			const next = prev - step;
			addHistory(`Kurang ${step} jadi ${next}`);
			return next;
		});
	};

	const reset = () => {
		setCount(0);
		addHistory("Reset ke 0");
	};

	const changeStep = (value) => {
		const nextValue = Number(value);
		if (!Number.isNaN(nextValue) && nextValue > 0) {
			setStep(nextValue);
		}
	};

	const changeTarget = (value) => {
		const nextValue = Number(value);
		if (!Number.isNaN(nextValue) && nextValue > 0) {
			setTarget(nextValue);
		}
	};

	const progress = Math.max(0, Math.min(100, (count / target) * 100));

	const value = {
		count,
		step,
		target,
		history,
		progress,
		increment,
		decrement,
		reset,
		changeStep,
		changeTarget
	};

	return <CounterContext.Provider value={value}>{children}</CounterContext.Provider>;
};

export const useCounter = () => useContext(CounterContext);