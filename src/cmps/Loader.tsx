import { Oval } from 'react-loader-spinner';

export const Loader = () => (
	<section style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
		<Oval height={50} width={50} ariaLabel='loading' color='#3b82f6' secondaryColor='#bfdbfe' strokeWidth={4} strokeWidthSecondary={4} />
	</section>
);
