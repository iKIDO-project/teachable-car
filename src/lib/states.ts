import { signal } from '@preact/signals';

export const appState = signal({
	debug: false,
	isTrained: false,
	isReleased: false,
});

export function updateAppState(properties) {
	appState.value = { ...appState.value, ...properties };
}

export const releaseState = signal({
	releaseNote: '',
	releaseName: '',
	releaseCreator: '',
});
