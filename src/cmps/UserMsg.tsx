// UserMsg.tsx
import { useState, useEffect, useRef } from 'react';
import { eventBus, SHOW_MSG, type UserMessage } from '../services/event-bus.service';

import '@fortawesome/fontawesome-free/css/all.min.css';

export const UserMsg = () => {
	const [msg, setMsg] = useState<UserMessage | null>(null);
	const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const closeMsg = () => {
		setMsg(null);
		if (timeoutIdRef.current) {
			clearTimeout(timeoutIdRef.current);
			timeoutIdRef.current = null;
		}
	};

	useEffect(() => {
		const unsubscribe = eventBus.on<UserMessage>(SHOW_MSG, (msg) => {
			setMsg(msg);
			window.scrollTo({ top: 0, behavior: 'smooth' });

			if (timeoutIdRef.current) {
				clearTimeout(timeoutIdRef.current);
			}

			timeoutIdRef.current = setTimeout(closeMsg, 4000);
		});
		return () => {
			unsubscribe();
			if (timeoutIdRef.current) {
				clearTimeout(timeoutIdRef.current);
			}
		};
	}, []);

	if (!msg) return null;

	return (
		<section className={`user-msg ${msg.type}`}>
			{msg.type === 'success' ? <i className='fa-solid fa-circle-check check-icon'></i> : <i className='fa-regular fa-circle-xmark x-icon'></i>}
			<span>{msg.txt}</span>
			<button type='button' className='btn close' onClick={closeMsg}>
				<i className='fa-solid fa-x'></i>
			</button>
		</section>
	);
};
