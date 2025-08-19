import { signal } from '@preact/signals';
import { getImageFeatures } from './teachableMachine';

export type TrainingClass = {
	name: string;
	id: number;
	description: string;
	imagesFeatures: unknown[];
	images: string[];
	isActive: boolean;
};

/**
 * @type {import('@preact/signals').Signal<TrainingClass[]>}
 */
export const uploadClasses = signal([]);

// global ID counter
const ID = signal(1);

function getDefaultProperties() {
	return {
		name: `Klasse ${ID.peek()}`,
		id: ID.peek(),
		description: 'Training Klasse',
		imagesFeatures: [],
		images: [],
		isActive: true,
	};
}

function findClassIndexByName(name) {
	return uploadClasses.value.findIndex((c) => c.name === name);
}

export function updateUploadClass(name, properties) {
	const currentState = structuredClone(uploadClasses.peek());

	const index = findClassIndexByName(name);

	if (index === -1) {
		console.error(`No class with name ${name} found`);
		return;
	}

	currentState[index] = { ...currentState[index], ...properties };

	uploadClasses.value = currentState;
}

export function addUploadClass(initalProperties) {
	const newClass = { ...getDefaultProperties(), ...initalProperties };

	uploadClasses.value = [...uploadClasses.value, newClass];
	ID.value = ID.value + 1;
}

export function removeUploadClass(name) {
	const index = findClassIndexByName(name);

	if (index === -1) {
		console.error(`No class with name ${name} found`);
		return;
	}

	uploadClasses.value = uploadClasses.value.filter((_, index_) => index_ !== index);
}

export async function generateImagesFeatures() {
	const currentState = uploadClasses.value.filter((c) => c.isActive);

	const processedImages = signal(0);

	for (const classData of currentState) {
		for (const dataUri of classData.images) {
			const imgElement = new Image();
			imgElement.src = dataUri;

			await imgElement.decode();

			const imageFeatures = getImageFeatures(imgElement);
			processedImages.value += 1;
			classData.imagesFeatures = [...classData.imagesFeatures, imageFeatures];
		}
	}

	uploadClasses.value = [...currentState];
}
