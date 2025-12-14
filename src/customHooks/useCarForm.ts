import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Car, CarDraft } from '../../types/Car';
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service';
import { carService } from '../services/car.service';
import { useCars } from './useCars';

export const useCarForm = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const { onAddCar, onUpdateCar } = useCars();
	const [car, setCar] = useState<CarDraft>(carService.getEmptyCar());

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
		const target = e.target;
		const field = target.name;

		let value: string | number | boolean | null = target.value;

		if (target instanceof HTMLInputElement) {
			switch (target.type) {
				case 'number':
				case 'range': {
					if (target.value === '' || target.value === 'null') {
						value = target.value === '' ? 0 : Number(target.value);
					}
					break;
				}

				case 'checkbox':
					value = target.checked;
					break;

				default:
					break;
			}
		}

		setCar((prevCar) => ({
			...prevCar,
			[field]: value,
		}));
	};

	function hasId(e: CarDraft): e is Car {
		return typeof e._id === 'string' && e._id.length > 0;
	}

	const handleSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
		ev.preventDefault();

		try {
			console.log({ car });
			if (!car._id) {
				await onAddCar(car);
				showSuccessMsg('Car added');
			} else {
				if (!hasId(car)) {
					showErrorMsg('Missing car id for update');
					return;
				}
				await onUpdateCar(car);
				showSuccessMsg('Car updated');
			}
			navigate('/');
		} catch (err: unknown) {
			let msg = 'Cannot add car';

			if (err instanceof Error) {
				msg = err.message;
			}

			showErrorMsg(msg);
		}
	};

	useEffect(() => {
		const loadCar = async () => {
			if (!id) return;

			try {
				const desiredCar = await carService.getById(id);
				// console.log({ desiredCar });
				setCar(desiredCar);
			} catch (err: unknown) {
				let msg = 'Oops, cannot load event';

				if (err instanceof Error) {
					msg = err.message;
				}
				showErrorMsg('Oops, cannot load event');
				navigate('/');
				throw new Error(msg);
			}
		};
		loadCar();
		window.scrollTo(0, 0);
	}, []);

	return {
		car,
		setCar,
		handleChange,
		handleSubmit,
	};
};
