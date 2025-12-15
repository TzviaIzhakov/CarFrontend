import type { Car, CarBase, CarChartPoint, CarDraft, CarFilterBy } from '../../types/Car.ts';
import { httpService } from './http.service.ts';

const query = async (
	filterBy: CarFilterBy = { carName: '', efficiency: 0, fastCharge: 0, price: 0, range: 0, topSpeed: 0, acceleration: 0 }
): Promise<Car[]> => {
	try {
		const cars = await httpService.get<Car[], CarFilterBy>('car', filterBy);
		return cars;
	} catch (err: unknown) {
		console.log('Cannot get cars', err);
		throw err;
	}
};

const getById = async (id: string) => {
	try {
		return await httpService.get<Car>(`car/${id}`);
	} catch (error) {
		console.log('Cannot get car', error);
		throw error;
	}
};

const remove = async (id: string) => {
	try {
		await httpService.delete<Car>(`car/${id}`);
	} catch (error) {
		console.log('Cannot remove car', error);
		throw error;
	}
};

const save = async (car: CarDraft): Promise<Car> => {
	try {
		let savedCar;
		if ('_id' in car && car._id) {
			savedCar = await httpService.put<Car, CarDraft>(`car/${car._id}`, car);
		} else {
			savedCar = await httpService.post<Car, CarDraft>('car', car);
		}
		return savedCar;
	} catch (error) {
		console.log('Cannot update or add car', error);
		throw error;
	}
};

const getEmptyCar = (): CarBase => {
	return {
		carName: '',
		efficiency: 0,
		fastCharge: null,
		price: null,
		range: 0,
		topSpeed: 0,
		acceleration: 0,
	};
};

const getDefaultFilter = (): CarFilterBy => {
	return { carName: '', efficiency: 0, fastCharge: 0, price: 0, range: 0, topSpeed: 0, acceleration: 0 };
};

const getFirstCars = async (filterBy: { cars: 10 }): Promise<CarChartPoint[]> => {
	try {
		const data: CarChartPoint[] = await httpService.get<CarChartPoint[], { cars: number }>('event/recent', filterBy);
		console.log({ data });
		return data;
	} catch (error) {
		console.log('Cannot get recent events', error);
		throw error;
	}
};

const getCarStatistics = async (filter: { carsNumber: number; topSpeed: number }): Promise<Car[]> => {
	try {
		const cars: Car[] = await httpService.get<Car[], { carsNumber: number; topSpeed: number }>('car/statistics', filter);
		return cars;
	} catch (error) {
		console.log('Cannot get car statistics', error);
		throw error;
	}
};

export const carService = {
	query,
	getById,
	save,
	remove,
	getEmptyCar,
	getDefaultFilter,
	getFirstCars,
	getCarStatistics,
};

// TEST DATA
// httpService.post(STORAGE_KEY, {title: 'Jira G', price: 980}).then(x => console.log(x))
