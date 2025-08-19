import { useSignal } from '@preact/signals';
import { generateImagesFeatures, uploadClasses } from '../../lib/imageClasses';
import { appState, updateAppState } from '../../lib/states';

import './TrainingModell.css';
import { $cn } from '../../lib/utils';
import { initCustomModel, processedClass, trainModel } from '../../lib/teachableMachine';

function TrainingModell() {
	const modelLoaded = useSignal(false);
	const loadedClasses = useSignal([]);
	const isTraining = useSignal(false);
	const failedLoading = useSignal(false);

	async function train() {
		isTraining.value = true;

		if (appState.value.isTrained) {
			updateAppState({ isTrained: false });
			loadedClasses.value = [];
		}

		const classState = uploadClasses.value;

		await initCustomModel(classState.filter((c) => c.isActive).length);

		await generateImagesFeatures();

		await trainModel();
		modelLoaded.value = true;
		updateAppState({ isTrained: true });

		isTraining.value = false;
	}

	processedClass.subscribe((className) => {
		if (className === '') {
			return;
		}

		const set = new Set(loadedClasses.value);
		set.add(className);
		loadedClasses.value = [...set];
	});

	return (
		<div className="training-modell">
			<div className="training-modell-controls">
				<button class="training-button tmButton" onClick={() => train()}>
					Modell trainieren
				</button>
			</div>
			<div className="training-modell-status">
				{failedLoading.value && (
					<div className="status-notifier">
						<p class="status-text">Fehler beim Laden</p>
						<div class="status-icon">
							<img class="icon" src="./x.svg" alt="" />
						</div>
					</div>
				)}

				{loadedClasses.value.map((c) => (
					<div key={c} className="status-notifier">
						<p class="status-text">{`Klasse ${c} geladen`}</p>
						<div class="status-icon">
							<img class="icon" src="./check.svg" alt="" />
						</div>
					</div>
				))}

				{(appState.value.isTrained || isTraining.value) && !failedLoading.value && (
					<div className="status-notifier">
						<p class={$cn(appState.value.isTrained && 'is-trained', 'status-text')}>{`Modell ${appState.value.isTrained ? 'bereit' : 'wartet'}`}</p>
						<div class="status-icon">
							{isTraining.value && <img class="icon" src="./loading.svg" alt="" />}
							{appState.value.isTrained && !isTraining.value && <img class="icon" src="./check.svg" alt="" />}
						</div>
					</div>
				)}
				{appState.value.debug && <div class="debug-augemented-img" id="debug-augemented-img" />}
			</div>
		</div>
	);
}

export default TrainingModell;
