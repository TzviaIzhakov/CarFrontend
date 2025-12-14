import { createStore, combineReducers } from 'redux';

import { systemReducer } from './system.reducer.ts';
import { carReducer } from './car.reducer.ts';

const rootReducer = combineReducers({
	carModule: carReducer,
	systemModule: systemReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?.() ?? undefined;

export const store = createStore(rootReducer, undefined, composeEnhancers);

export type RootState = ReturnType<typeof store.getState>;

store.subscribe(() => {
	console.log('**** Store state changed: ****');
	console.log('storeState:\n', store.getState());
	console.log('*******************************');
});
