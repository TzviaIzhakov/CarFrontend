import { useEffect, useRef, useState } from 'react';
import type { CarFilterBy } from '../../types/Car';

type FilterByProps = {
	globalFilter: CarFilterBy;
	setFilterBy: (filterBy: CarFilterBy) => void;
};

export const CarFilter = ({ globalFilter, setFilterBy }: FilterByProps) => {
	const [filterByToEdit, setFilterByToEdit] = useState<CarFilterBy>(globalFilter);
	const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const handleChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
		const target = ev.target;
		const field = target.name;
		let value: string | number | boolean = target.value;

		switch (target.type) {
			case 'number':
			case 'range':
				value = target.value === '' ? '' : Number(target.value);
				break;

			case 'checkbox':
				value = target.checked;
				break;

			default:
				break;
		}

		const updatedFilter = { ...filterByToEdit, [field]: value };

		setFilterByToEdit(updatedFilter);

		if (debounceRef.current) clearTimeout(debounceRef.current);

		debounceRef.current = setTimeout(() => {
			setFilterBy({ ...globalFilter, ...updatedFilter });
		}, 400);
	};

	const handleSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
		ev.preventDefault();
		if (debounceRef.current) {
			clearTimeout(debounceRef.current);
			debounceRef.current = null;
		}

		setFilterBy({ ...globalFilter, ...filterByToEdit });
	};

	useEffect(() => {
		return () => {
			if (debounceRef.current) clearTimeout(debounceRef.current);
		};
	}, []);

	return (
		<section className='car-filter-container'>
			<form className='filter-form' onSubmit={handleSubmit}>
				<div className='filter-field'>
					<label className='form-label' htmlFor='carName'>
						Enter car name
					</label>
					<input
						id='carName'
						name='carName'
						type='text'
						className='form-input'
						placeholder='Enter Filter'
						onChange={handleChange}
						value={filterByToEdit.carName}
					/>
				</div>
			</form>
		</section>
	);
};
