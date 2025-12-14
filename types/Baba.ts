export type BabaBase = {
	// _id: string;
	title: string;
	price: number;
};

export type Baba = BabaBase & { _id: string };
export type BabaDraft = BabaBase & { _id?: string };

export type BabaState = {
	babas: Baba[];
	lastRemovedBaba: Baba | null;
	globalFilter: BabaFilterBy;
};

export const SET_BABAS = 'SET_BABAS' as const;
export const REMOVE_BABA = 'REMOVE_BABA' as const;
export const ADD_BABA = 'ADD_BABA' as const;
export const UPDATE_BABA = 'UPDATE_BABA' as const;
export const UNDO_REMOVE_BABA = 'UNDO_REMOVE_BABA' as const;
export const SET_FILTER_BY = 'SET_FILTER_BY' as const;

export type BabaAction =
	| { type: typeof SET_BABAS; babas: Baba[] }
	| { type: typeof ADD_BABA; baba: Baba }
	| { type: typeof REMOVE_BABA; babaId: string }
	| { type: typeof UPDATE_BABA; baba: Baba }
	| { type: typeof SET_FILTER_BY; globalFilter: BabaFilterBy }
	| { type: typeof UNDO_REMOVE_BABA };

export type NewBaba = Omit<Baba, '_id'>;

export type BabaFilterBy = {
	title: string;
	price: number;
};
