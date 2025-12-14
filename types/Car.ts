export type CarBase = {
	carName: string;
	efficiency: number;
	fastCharge?: number | null;
	price?: number | null;
	range: number;
	topSpeed: number;
	acceleration: number;
};

export type Car = CarBase & { _id: string };
export type CarDraft = CarBase & { _id?: string };

export type CarState = {
	cars: Car[];
	lastRemovedCar: Car | null;
	globalFilter: CarFilterBy;
};

export const SET_CARS = 'SET_CARS' as const;
export const REMOVE_CAR = 'REMOVE_CAR' as const;
export const ADD_CAR = 'ADD_CAR' as const;
export const UPDATE_CAR = 'UPDATE_CAR' as const;
export const UNDO_REMOVE_CAR = 'UNDO_REMOVE_CAR' as const;
export const SET_FILTER_BY = 'SET_FILTER_BY' as const;

export type CarAction =
	| { type: typeof SET_CARS; cars: Car[] }
	| { type: typeof ADD_CAR; car: Car }
	| { type: typeof REMOVE_CAR; carId: string }
	| { type: typeof UPDATE_CAR; car: Car }
	| { type: typeof SET_FILTER_BY; globalFilter: CarFilterBy }
	| { type: typeof UNDO_REMOVE_CAR };

export type NewCar = Omit<Car, '_id'>;

export type CarFilterBy = {
	carName: string;
	efficiency: number;
	fastCharge: number;
	price: number;
	range: number;
	topSpeed: number;
	acceleration: number;
};

export type CarChartPoint = {
	carName: string; // STRING axis
	price: number; // NUMBER axis
};
