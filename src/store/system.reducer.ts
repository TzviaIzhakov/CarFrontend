import type { SystemAction } from '../../types/System';
import { LOADING_START, LOADING_DONE } from '../../types/System';

type SystemState = {
	isLoading: boolean;
};

const initialState: SystemState = {
	isLoading: false,
};

export function systemReducer(state = initialState, action: SystemAction): SystemState {
	switch (action.type) {
		case LOADING_START:
			return { ...state, isLoading: true };

		case LOADING_DONE:
			console.log('Loading done');
			return { ...state, isLoading: false };

		default:
			return state;
	}
}
