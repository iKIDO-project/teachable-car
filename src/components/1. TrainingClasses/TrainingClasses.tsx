import './TrainingClasses.css';

import { $cn } from '../../lib/utils';
import UploadClassCard from './ImageClass';
import { addUploadClass, uploadClasses } from '../../lib/imageClasses';
import { mbnModel } from '../../lib/teachableMachine';

function TrainingClasses() {
	return (
		<div class="training-classes">
			{mbnModel.value !== null && (
				<>
					<div class="inputs">
						<ul class={$cn(uploadClasses.value.length === 0 && 'hidden', 'classes-list')}>
							{uploadClasses.value.map((c) => (
								<UploadClassCard trainingClass={c} key={c.name} />
							))}
						</ul>
						<div class="classes-controls">
							<button onClick={() => addUploadClass()} class="tmButton add-btn">
								Klasse hinzufügen
							</button>
						</div>
					</div>
				</>
			)}
		</div>
	);
}

export default TrainingClasses;
