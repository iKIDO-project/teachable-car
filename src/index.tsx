import 'preact/debug';

import '@unocss/reset/tailwind.css';
import './style.css';
import './app.css';

import { render } from 'preact';

import { useSignal } from '@preact/signals';
import Section from './components/Section/Section';
import TrainingClasses from './components/1. TrainingClasses/TrainingClasses.js';

import TrainingModell from './components/2. Training/TrainingModell';
import OutputSelection from './components/3. OutputSelection/OutputSelection';
import Predict from './components/4. Predict/predict';
import Release from './components/5. Release/Release';
import { appState, releaseState } from './lib/states';
import { $cn } from './lib/utils.js';
import { loadMobileNetModel, mbnModel } from './lib/teachableMachine';

export function App() {
	const activeSection = useSignal(0);
	const arrowKeyPressed = useSignal(false);
	document.addEventListener('keydown', (event) => {
		if (event.key === 'ArrowRight') {
			if (arrowKeyPressed.value) {
				return;
			}
			nextSection();
			arrowKeyPressed.value = true;
		}
		if (event.key === 'ArrowLeft') {
			if (arrowKeyPressed.value) {
				return;
			}
			previousSection();
			arrowKeyPressed.value = true;
		}
	});

	document.addEventListener('keyup', (event) => {
		if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
			arrowKeyPressed.value = false;
		}
	});

	function nextSection() {
		if (activeSection.value === 4) {
			return;
		}
		activeSection.value = activeSection.value + 1;
	}

	function previousSection() {
		if (activeSection.value === 0) {
			return;
		}
		activeSection.value = activeSection.value - 1;
	}

	loadMobileNetModel();

	return (
		<div class="App">
			<header class="header">
				{!appState.value.isReleased && <h1>Teachable Car</h1>}
				{appState.value.isReleased && (
					<div className="release-view-header">
						<h1>{releaseState.value.releaseName}</h1>
						<button class="tmButton return-btn" onClick={() => (appState.value.isReleased = false)}>
							Modell bearbeiten
						</button>
					</div>
				)}
			</header>
			{(mbnModel.value === null) && (
				<div className="loading">
					<h2>App wird geladen...</h2>
					<span class="mbn-spinner" />
				</div>
			)}
			{mbnModel.value !== null && (
				<>
					<main class={$cn('main', appState.value.isReleased && 'release-view')}>
						{appState.value.isReleased && (
							<div class="release-data">
								<h2 class="release-creator">
									Ersteller:
									{releaseState.value.releaseCreator}
								</h2>
								<div class="release-note">
									<h3>{releaseState.value.releaseNote}</h3>
								</div>
							</div>
						)}
						<div class="content">
							{!appState.value.isReleased && (
								<>
									<Section title="1. Trainingsdaten" active={activeSection.value === 0}>
										<TrainingClasses />
									</Section>
									<Section title="2. Training" active={activeSection.value === 1}>
										<TrainingModell />
									</Section>
									<Section title="3. Label" active={activeSection.value === 2}>
										<OutputSelection />
									</Section>
								</>
							)}
							<Section title="4. Test" active={activeSection.value === 3 || appState.value.isReleased}>
								<Predict />
							</Section>

							{!appState.value.isReleased && (
								<Section title="5. Freigabe" active={activeSection.value === 4}>
									<Release />
								</Section>
							)}
						</div>
					</main>
					<>
						{!appState.value.isReleased && (
							<div className="controlbar">
								<button onClick={previousSection} className="prevSection tmButton">
									Zurück
								</button>
								<button onClick={nextSection} className="nextSection tmButton">
									Weiter
								</button>
							</div>
						)}
					</>
				</>
			)}
		</div>
	);
}

render(<App />, document.body);
