import { ADD_CAR, REMOVE_CAR, SET_CARS, SET_FILTER_BY, UNDO_REMOVE_CAR, UPDATE_CAR, type Car, type CarAction, type CarState } from '../../types/Car';
import { carService } from '../services/car.service';

const initialState: CarState = {
	cars: [],
	lastRemovedCar: null,
	globalFilter: carService.getDefaultFilter(),
};

export const carReducer = (state: CarState = initialState, action: CarAction): CarState => {
	let cars;
	let newState = state;

	switch (action.type) {
		case SET_CARS:
			newState = { ...state, cars: action.cars };
			break;
		case REMOVE_CAR: {
			const lastRemovedCar = state.cars.find((car: Car) => car._id === action.carId) ?? null;

			cars = state.cars.filter((car: Car) => car._id !== action.carId);
			newState = { ...state, cars, lastRemovedCar };
			break;
		}
		case SET_FILTER_BY:
			newState = { ...state, globalFilter: { ...state.globalFilter, ...action.globalFilter } };
			break;
		case ADD_CAR:
			newState = { ...state, cars: [...state.cars, action.car] };
			break;
		case UPDATE_CAR:
			cars = state.cars.map((car: Car) => (car._id === action.car._id ? action.car : car));
			newState = { ...state, cars };
			break;
		case UNDO_REMOVE_CAR:
			if (state.lastRemovedCar) {
				newState = { ...state, cars: [...state.cars, state.lastRemovedCar], lastRemovedCar: null };
			}
			break;
		default:
	}
	return newState;
};
