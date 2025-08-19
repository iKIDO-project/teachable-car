import './predict.css';

import { useSignal } from '@preact/signals';
import { appState } from '../../lib/states';
import { predictionResult, predictClass } from '../../lib/teachableMachine';

function Predict() {
	const dataURI = useSignal('');

	function onChangeHandler(event) {
		const file = event.target.files[0];
		const reader = new FileReader();
		reader.addEventListener('load', (event) => {
			/** @type {string} */
			const result = event.target.result as string;
			dataURI.value = result;
			const imgElement = document.createElement('img');

			imgElement.src = result as string;

			imgElement.addEventListener('load', async () => {
				predictClass(imgElement);
			});
		});

		if (!file) {
			return;
		}

		reader.readAsDataURL(file);
	}

	return (
		<div class="predict">

			{!appState.value.isTrained && (
				<h3 class="predict-not-trained">
					Bevor du deine Machine testen kannst, musst du sie trainieren.
				</h3>
			)}

			{appState.value.isTrained && (
				<>
					<div className="predict-image">
						<div class="predict-image-wrapper">
							<div class="predict-image-upload">
								<input id="predict-image-input" class="predict-image-input" type="file" accept="image/*" onChange={onChangeHandler} />
								<label htmlFor="predict-image-input" class="predict-image-input-label">
									<div class="predict-image-upload-text">{dataURI.value ? 'neues Bild hochladen' : 'Bild hochladen'}</div>
									<div class="upload-icon">
										<img class="icon" src="./image-up.svg" alt="" />
									</div>
								</label>
							</div>
							{dataURI.value !== '' && (
								<div className="predict-img-wrapper">
									<img class="predict-test-image" id="predict-test-image" src={dataURI.value} alt="" />
								</div>
							)}
						</div>
					</div>

					<div class="prediction">
						{predictionResult.value.length > 0 && appState.value.isReleased && (
							<p class="prediction-text">
								Klasse:
								{' '}
								<b>{`${predictionResult.value[0].name}`}</b>
							</p>
						)}

						{predictionResult.value.length > 0 && (
							<div class="prediction-output">
								<h4>Ausgabe:</h4>
								{JSON.stringify(predictionResult.value[1])}
							</div>
						)}
					</div>
				</>
			)}
		</div>
	);
}

export default Predict;
