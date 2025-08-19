import { useSignal } from '@preact/signals';
import { uploadClasses, updateUploadClass } from '../../lib/imageClasses';
import { appState } from '../../lib/states';
import './OutputSelection.css';

function OutputSelection() {
	const outputType = useSignal('text');

	const activeClasses = uploadClasses.value.filter((c) => c.isActive);

	const selectedClassIndex = useSignal(0);

	function onSelectionChange(event) {
		selectedClassIndex.value = Number(event.target.value);
	}

	function onMediumInputChange(event) {
		const newMedium = event.target.value;
		outputType.value = newMedium;
	}

	function onTextAreaInput(event) {
		const newText = event.target.value;

		updateUploadClass(activeClasses[selectedClassIndex.value].name, { outputMediaText: newText });
		return;
	}

	function onImageInput(event) {
		const files = event.target.files;

		if (!files) {
			return;
		}

		const imageFile = files[0];

		const reader = new FileReader();

		reader.addEventListener('load', (event) => {
			const result = event.target.result;
			updateUploadClass(activeClasses[selectedClassIndex.value].name, { outputMediaImage: result });
			return;
		});

		reader.readAsDataURL(imageFile);
	}

	function onAudioInput(event) {
		const files = event.target.files;

		if (!files) {
			return;
		}

		const audioFile = files[0];

		if (audioFile.size > 5 * 1024 * 1024) {
			console.error('Audio file is too big');
			return;
		}

		const reader = new FileReader();

		reader.addEventListener('load', (event) => {
			const result = event.target.result;
			updateUploadClass(activeClasses[selectedClassIndex.value].name, { outputMediaAudio: result });
			return;
		});

		reader.readAsDataURL(audioFile);
	}

	return (
		<div className="output-selection">
			{!appState.value.isTrained && (
				<div class="output-selection-pretext">
					{activeClasses.length === 0 && <h3>Erstelle zunächst deine Klassen und trainiere das Modell.</h3>}
					{activeClasses.length > 0 && <h3>Trainiere zunächst dein Modell.</h3>}
				</div>
			)}
			{appState.value.isTrained && (
				<>
					<div className="output-selection-dropdown">
						{activeClasses.length > 0 && (
							<select onInput={onSelectionChange} name="training-class" id="training-class">
								{activeClasses.map((c, index) => (
									<option key={c.name} value={index}>
										{c.name}
									</option>
								))}
							</select>
						)}
					</div>
					<div className="output-selection-medium">
						<div className="selection-inputs">
							<label class="output-selection-label selection-label-text" htmlFor="output-medium-text">
								Text
								<input onClick={onMediumInputChange} checked={outputType.value === 'text'} class="output-selection-input" value="text" type="radio" name="output-medium" id="output-medium-text" />
							</label>
						</div>
						<div className="selection-inputs">
							<label class="output-selection-label selection-label-image" htmlFor="output-medium-image">
								Bild
								<input onClick={onMediumInputChange} checked={outputType.value === 'image'} class="output-selection-input" value="image" type="radio" name="output-medium" id="output-medium-image" />
							</label>
						</div>
						<div className="selection-inputs">
							<label class="output-selection-label selection-label-audio" htmlFor="output-medium-audio">
								Audio
								<input onClick={onMediumInputChange} checked={outputType.value === 'audio'} class="output-selection-input" value="audio" type="radio" name="output-medium" id="output-medium-audio" />
							</label>
						</div>
					</div>
					<div class="output-media">
						{outputType.value === 'text' && <textarea value={activeClasses[selectedClassIndex.value].outputMediaText} onInput={onTextAreaInput} class="output-text" />}
						{outputType.value === 'image' && (
							<div className="output-media-image">
								<label class="output-medium-label medium-label-image" htmlFor="output-image">
									<div className="output-medium-upload-text">Bild Hochladen</div>
									<div class="upload-icon">
										<img class="icon" src="./image-up.svg" alt="" />
									</div>
									<input onInput={onImageInput} type="file" accept="image/*" id="output-image" />
								</label>

								{activeClasses[selectedClassIndex.value].outputMediaImage && <img class="output-media-image-preview" src={activeClasses[selectedClassIndex.value].outputMediaImage} alt="output image" />}
							</div>
						)}
						{outputType.value === 'audio' && (
							<div className="output-media-audio">
								<label class="output-medium-label medium-label-audio" htmlFor="output-audio">
									<div className="output-medium-upload-text">Audio Hochladen</div>
									<div class="upload-icon">
										<img class="icon" src="./file-up.svg" alt="" />
									</div>
									<input onInput={onAudioInput} type="file" accept="audio/*" id="output-audio" />
								</label>
								{activeClasses[selectedClassIndex.value].outputMediaAudio && <audio class="output-media-audio-preview" src={activeClasses[selectedClassIndex.value].outputMediaAudio} controls />}
							</div>
						)}
					</div>
				</>
			)}
		</div>
	);
}

export default OutputSelection;
