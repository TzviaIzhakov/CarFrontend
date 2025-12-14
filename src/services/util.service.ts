const makeId = (length = 6): string => {
	let txt = '';
	const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

	for (let i = 0; i < length; i++) {
		txt += possible.charAt(Math.floor(Math.random() * possible.length));
	}

	return txt;
};

const makeLorem = (size = 100): string => {
	const words = [
		'The sky',
		'above',
		'the port',
		'was',
		'the color of television',
		'tuned',
		'to',
		'a dead channel',
		'.',
		'All',
		'this happened',
		'more or less',
		'.',
		'I',
		'had',
		'the story',
		'bit by bit',
		'from various people',
		'and',
		'as generally',
		'happens',
		'in such cases',
		'each time',
		'it',
		'was',
		'a different story',
		'.',
		'It',
		'was',
		'a pleasure',
		'to',
		'burn',
	];
	let txt = '';
	while (size > 0) {
		size--;
		txt += words[Math.floor(Math.random() * words.length)] + ' ';
	}
	return txt;
};

const getRandomIntInclusive = (min: number, max: number): number => {
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min + 1)) + min; //The maximum is inclusive and the minimum is inclusive
};

const debounce = <T extends (...args: unknown[]) => void>(func: T, timeout = 300): ((...args: Parameters<T>) => void) => {
	let timer: ReturnType<typeof setTimeout>;
	return (...args: Parameters<T>): void => {
		clearTimeout(timer);
		timer = setTimeout(() => {
			func(...args);
		}, timeout);
	};
};

const saveToStorage = <T>(key: string, value: T): void => {
	localStorage.setItem(key, JSON.stringify(value));
};

const loadFromStorage = <T>(key: string): T | undefined => {
	const data = localStorage.getItem(key);
	return data ? (JSON.parse(data) as T) : undefined;
};

// util function
const getAssetSrc = (name: string): string => {
	const path = `/src/assets/${name}`;
	const modules: Record<string, { default: string }> = import.meta.glob('/src/assets/*', { eager: true });
	const mod = modules[path];
	if (!mod) {
		throw new Error(`Asset not found: ${name}`);
	}
	return mod.default;
};

export const setIsoDate = (prevIso: string | undefined, dateStr: string): string => {
	const base = prevIso ? new Date(prevIso) : new Date();
	const [y, m, d] = dateStr.split('-').map(Number);
	base.setFullYear(y, m - 1, d);
	return base.toISOString();
};

export const setIsoTime = (prevIso: string | undefined, timeStr: string): string => {
	const base = prevIso ? new Date(prevIso) : new Date();
	const [h, mi] = timeStr.split(':').map(Number);
	base.setHours(h, mi, 0, 0);
	return base.toISOString();
};

export function formatIsoToDateTime(iso?: string | null): string {
	if (!iso) return '-';

	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return '-';

	return new Intl.DateTimeFormat('he-IL', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
	}).format(date);
}

const formatIsoToTimeHours = (isoString: string): string => {
	const date = new Date(isoString);

	if (Number.isNaN(date.getTime())) return '';

	const timePart = date.toLocaleTimeString('he-IL', {
		hour: '2-digit',
		minute: '2-digit',
	});

	return `${timePart}`;
};

export const formTimestampToDate = (value: string): Date | null => {
	//  2025-12-11 09:30
	const DATE_TIME_REGEX = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;

	if (!DATE_TIME_REGEX.test(value)) {
		return null;
	}

	const [datePart, timePart] = value.split(' ');
	const [year, month, day] = datePart.split('-').map(Number);
	const [hour, minute] = timePart.split(':').map(Number);

	if (month < 1 || month > 12) return null;
	if (day < 1 || day > 31) return null;
	if (hour < 0 || hour > 23) return null;
	if (minute < 0 || minute > 59) return null;

	const d = new Date(year, month - 1, day, hour, minute);

	if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day || d.getHours() !== hour || d.getMinutes() !== minute) {
		return null;
	}

	return d;
};

export const dateToFormTimestamp = (date: Date): string => {
	if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
		return '';
	}

	const pad = (n: number) => String(n).padStart(2, '0');

	const year = date.getFullYear();
	const month = pad(date.getMonth() + 1);
	const day = pad(date.getDate());
	const hours = pad(date.getHours());
	const minutes = pad(date.getMinutes());

	return `${year}-${month}-${day} ${hours}:${minutes}`;
};

export function formatIsoToDate(iso: string): string {
	if (!iso) return '';
	return iso.slice(0, 10); // "YYYY-MM-DD"
}

const isValidDateTime = (value: string): boolean => {
	const DATE_TIME_REGEX = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;

	if (!DATE_TIME_REGEX.test(value)) return false;

	const [datePart, timePart] = value.split(' ');
	const [year, month, day] = datePart.split('-').map(Number);
	const [hour, minute] = timePart.split(':').map(Number);

	if (month < 1 || month > 12) return false;
	if (day < 1 || day > 31) return false;
	if (hour < 0 || hour > 23) return false;
	if (minute < 0 || minute > 59) return false;

	const d = new Date(year, month - 1, day, hour, minute);

	return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day && d.getHours() === hour && d.getMinutes() === minute;
};

const isValidDate = (value: string): boolean => {
	const DATE_TIME_REGEX = /^\d{4}-\d{2}-\d{2}$/;

	if (!DATE_TIME_REGEX.test(value)) return false;

	const [year, month, day] = value.split('-').map(Number);

	if (year < 1000 || year > 9999) return false;
	if (month < 1 || month > 12) return false;
	if (day < 1 || day > 31) return false;

	const d = new Date(year, month - 1, day);

	return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day;
};

export const utilService = {
	makeId,
	makeLorem,
	getRandomIntInclusive,
	debounce,
	saveToStorage,
	loadFromStorage,
	getAssetSrc,
	formatIsoToDateTime,
	isValidDateTime,
	dateToFormTimestamp,
	formTimestampToDate,
	formatIsoToTimeHours,
	isValidDate,
	formatIsoToDate,
	setIsoTime,
	setIsoDate,
};
