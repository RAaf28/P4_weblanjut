import React from "react";
import { CounterProvider, useCounter } from "./context/HitungContext";
import DashboardHeader from "./components/DashboardHeader";
import CounterMeter from "./components/CounterMeter";
import ActionControls from "./components/ActionControls";
import StepCustomizer from "./components/StepCustomizer";
import TargetEditor from "./components/TargetEditor";
import SimpleNote from "./components/SimpleNote";
import "./App.css";

const DashboardContent = () => {
	const { count, target } = useCounter();

	return (
		<main className="app-shell">
			<section className="simple-card">
				<DashboardHeader />
				<CounterMeter />
				<div className="simple-grid">
					<ActionControls />
					<StepCustomizer />
					<TargetEditor />
				</div>
				<p className="status-text">
					Status: {count >= target ? "Target sudah tercapai" : "Belum mencapai target"}
				</p>
				<SimpleNote />
			</section>
		</main>
	);
};

function App() {
	return (
		<CounterProvider>
			<DashboardContent />
		</CounterProvider>
	);
}

export default App;