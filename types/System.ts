export const LOADING_START = 'LOADING_START';
export const LOADING_DONE = 'LOADING_DONE';

export type SystemAction = { type: typeof LOADING_START; isLoading: true } | { type: typeof LOADING_DONE; isLoading: false };
