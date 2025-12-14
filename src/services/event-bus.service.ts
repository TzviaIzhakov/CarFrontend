export const SHOW_MSG = 'show-msg';

type Listener<T = unknown> = (data: T) => void;

const createEventEmitter = () => {
	const listenersMap: Record<string, Listener<unknown>[]> = {};

	return {
		on<T = unknown>(evName: string, listener: Listener<T>): () => void {
			const listeners = listenersMap[evName] || [];
			listenersMap[evName] = [...listeners, listener as Listener<unknown>];

			return () => {
				listenersMap[evName] = listenersMap[evName].filter((func) => func !== listener);
			};
		},

		emit<T = unknown>(evName: string, data: T): void {
			const listeners = listenersMap[evName];
			if (!listeners) return;

			listeners.forEach((listener) => {
				(listener as Listener<T>)(data);
			});
		},
	};
};

export const eventBus = createEventEmitter();

export interface UserMessage {
	txt: string;
	type: 'success' | 'error';
}

export const showUserMsg = (msg: UserMessage): void => {
	eventBus.emit<UserMessage>(SHOW_MSG, msg);
};

export const showSuccessMsg = (txt: string): void => {
	showUserMsg({ txt, type: 'success' });
};

export const showErrorMsg = (txt: string): void => {
	showUserMsg({ txt, type: 'error' });
};

// Attach to the window object for global access
declare global {
	interface Window {
		showUserMsg: typeof showUserMsg;
	}
}

window.showUserMsg = showUserMsg;
