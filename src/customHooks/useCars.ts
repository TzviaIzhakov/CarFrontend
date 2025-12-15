// src/hooks/useCars.ts
import { useEffect } from 'react';

import type { Car, CarBase, CarFilterBy } from '../../types/Car';

import { useAppSelector } from './useAppSelector';

import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service';
import { addCar, loadCars, removeCar, removeCarOptimistic, updateCar, setFilterBy } from '../store/car.actions';
import { carService } from '../services/car.service';

interface UseCarsResult {
	cars: Car[];
	onRemoveCar: (id: string) => Promise<void>;
	onAddCar: (car: CarBase) => Promise<void>;
	onUpdateCar: (car: Car) => Promise<void>;
	globalFilter: CarFilterBy;
	setFilterBy: (globalFilter: CarFilterBy) => void;
	onRemoveCarOptimistic: (id: string) => Promise<void>;
	isLoading: boolean;
	getCarStatistics: () => Promise<Car[]>;
}

export const useCars = (): UseCarsResult => {
	const globalFilter = useAppSelector((state) => state.carModule.globalFilter);
	const cars = useAppSelector((state) => state.carModule.cars);
	const isLoading = useAppSelector((state) => state.systemModule.isLoading);

	const onRemoveCar = async (id: string): Promise<void> => {
		try {
			await removeCar(id);
			showSuccessMsg('Car removed');
		} catch (err: unknown) {
			let msg = 'Cannot remove car';

			if (err instanceof Error) {
				msg = err.message;
			}

			showErrorMsg(msg);
		}
	};

	const onAddCar = async (car: CarBase): Promise<void> => {
		try {
			const savedCar = await addCar(car);
			showSuccessMsg(`Car added (id: ${savedCar._id})`);
		} catch (err: unknown) {
			let msg = 'Cannot add car';

			if (err instanceof Error) {
				msg = err.message;
			}

			showErrorMsg(msg);
		}
	};

	const onUpdateCar = async (car: Car): Promise<void> => {
		try {
			const savedCar = await updateCar(car);
			showSuccessMsg(`Car updated, new price: ${savedCar.price}`);
		} catch (err: unknown) {
			let msg = 'Cannot update car';

			if (err instanceof Error) {
				msg = err.message;
			}

			showErrorMsg(msg);
		}
	};

	const onRemoveCarOptimistic = async (id: string) => {
		try {
			await removeCarOptimistic(id);
		} catch (error: unknown) {
			let msg = 'Cannot remove car';
			if (error instanceof Error) {
				msg = error.message;
			}

			throw new Error(msg);
		}
	};

	const getCarStatistics = async () => {
		try {
			const filter = { carsNumber: 10, topSpeed: 170 };
			const cars = await carService.getCarStatistics(filter);
			return cars;
		} catch (error: unknown) {
			let msg = 'Cannot get car statistics';
			if (error instanceof Error) {
				msg = error.message;
			}

			throw new Error(msg);
		}
	};

	useEffect(() => {
		window.scrollTo(0, 0);
		loadCars();
	}, [globalFilter]);

	return {
		cars,
		onRemoveCar,
		onUpdateCar,
		onAddCar,
		globalFilter,
		setFilterBy,
		onRemoveCarOptimistic,
		isLoading,
		getCarStatistics,
	};
};
