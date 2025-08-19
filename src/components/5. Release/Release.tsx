import './Release.css';

import { appState, releaseState, updateAppState } from '../../lib/states';
import { useSignal } from '@preact/signals';
import { predictionResult } from '../../lib/teachableMachine';

function Release() {
	const textAreaText = useSignal(releaseState.value.releaseNote);
	const textAreaName = useSignal(releaseState.value.releaseName);
	const textAreaCreator = useSignal(releaseState.value.releaseCreator);

	function release() {
		predictionResult.value = [];
		updateAppState({ isRelesed: true });
		releaseState.value = { releaseNote: textAreaText.value, releaseCreator: textAreaCreator.value, releaseName: textAreaName.value };
	}

	function handleOnInput(event) {
		/** @type {HTMLTextAreaElement} */
		const element = event.target;
		if (element.id === 'release-name') {
			textAreaName.value = event.target.value;
		}
		if (element.id === 'release-creator') {
			textAreaCreator.value = event.target.value;
		}
		if (element.id === 'release-textarea') {
			textAreaText.value = event.target.value;
		}
	}

	return (
		<div className="release">
			{!appState.value.isTrained && <h3>Bevor du deine Maschine freigeben kannst, musst du sie trainieren.</h3>}

			{appState.value.isTrained && (
				<>
					<h3>Wie soll dein Prototyp heißen?</h3>
					<textarea onInput={handleOnInput} value={textAreaName.value} class="release-name" id="release-name" />
					<h3>Wer hat den Prototypen erstellt?</h3>
					<textarea onInput={handleOnInput} value={textAreaCreator.value} class="release-creator" id="release-creator" />
					<h3>Beschreibe, was dein Prototyp kann und gebe ihn frei.</h3>
					<textarea onInput={handleOnInput} value={textAreaText.value} class="release-textarea" id="release-textarea" />
					<button type="button" class="release-btn tmButton" onClick={release}>
						Freigeben
					</button>
				</>
			)}
		</div>
	);
}

export default Release;
