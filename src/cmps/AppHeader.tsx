import { NavLink } from 'react-router-dom';
import routes from '../routes';

export const AppHeader = () => {
	return (
		<header className='app-header'>
			<div className='layout-container'>
				<nav className='flex align-center justify-between'>
					{routes.map(
						(route) =>
							route.shouldRender && (
								<NavLink key={route.path} to={route.path}>
									{route.label}
								</NavLink>
							)
					)}
				</nav>
			</div>
		</header>
	);
};
