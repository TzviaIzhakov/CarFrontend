import { LOADING_DONE, LOADING_START, type SystemAction } from '../../types/System.ts';

export const loadingStart = (): SystemAction => ({
	type: LOADING_START,
	isLoading: true,
});

export const loadingDone = (): SystemAction => ({
	type: LOADING_DONE,
	isLoading: false,
});
