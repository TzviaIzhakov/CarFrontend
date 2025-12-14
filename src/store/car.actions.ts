import { store } from './store.ts';

import { ADD_CAR, REMOVE_CAR, SET_CARS, SET_FILTER_BY, UNDO_REMOVE_CAR, UPDATE_CAR, type Car, type CarBase, type CarFilterBy } from '../../types/Car.ts';

import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.ts';
import { LOADING_START } from '../../types/System.ts';
import { loadingDone, loadingStart } from './system.actions.ts';
import { carService } from '../services/car.service.ts';

// Action Creators:
export const getActionRemoveCar = (carId: string) => {
	return {
		type: REMOVE_CAR,
		carId,
	};
};
export const getActionAddCar = (car: Car) => {
	return {
		type: ADD_CAR,
		car,
	};
};

export const getActionUpdateCar = (car: Car) => {
	return {
		type: UPDATE_CAR,
		car,
	};
};

export function getActionUndoRemoveCar(carId: string) {
	return {
		type: UNDO_REMOVE_CAR,
		carId,
	};
}

export function getActionSetCars(cars: Car[]) {
	return {
		type: SET_CARS,
		cars,
	};
}

export function setFilterBy(globalFilter: CarFilterBy) {
	store.dispatch({ type: SET_FILTER_BY, globalFilter });
}

export const getActionSetCarsLoading = (isLoading: boolean) => {
	return {
		type: LOADING_START,
		isLoading,
	};
};

export const loadCars = async () => {
	try {
		store.dispatch(loadingStart());
		const { globalFilter } = store.getState().carModule;
		const cars = await carService.query(globalFilter);
		console.log('Cars from DB:', cars);

		store.dispatch(getActionSetCars(cars));
	} catch (err) {
		console.log('Cannot load cars', err);
		throw err;
	} finally {
		store.dispatch(loadingDone());
	}
};

export const removeCar = async (id: string) => {
	try {
		await carService.remove(id);
		store.dispatch(getActionRemoveCar(id));
	} catch (err) {
		console.log('Cannot remove car', err);
		throw err;
	}
};

export const addCar = async (car: CarBase) => {
	try {
		const savedCar = await carService.save(car);
		console.log('Added Car', savedCar);
		store.dispatch(getActionAddCar(savedCar));
		return savedCar;
	} catch (err) {
		console.log('Cannot add car', err);
		throw err;
	}
};

export const updateCar = async (car: Car) => {
	try {
		const savedCar = await carService.save(car);
		console.log('Updated Car:', savedCar);
		store.dispatch(getActionUpdateCar(savedCar));
		return savedCar;
	} catch (err: unknown) {
		if (err instanceof Error) console.log('Cannot save car', err.message);
		throw err;
	}
};

// Demo for Optimistic Mutation
// (IOW - Assuming the server call will work, so updating the UI first)
export const removeCarOptimistic = async (id: string) => {
	try {
		store.dispatch(getActionRemoveCar(id));
		showSuccessMsg('Car removed');

		await carService.remove(id);
		console.log('Server Reported - Deleted Successfully');
	} catch (error: unknown) {
		showErrorMsg('Cannot remove car');
		if (error instanceof Error) console.log('Cannot remove cars', error.message);
		store.dispatch(getActionUndoRemoveCar(id));
	}
};
