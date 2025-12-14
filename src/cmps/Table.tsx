export const Table = () => {
	return (
		<div className='table-wrapper'>
			<table className='table'>
				<thead>
					<tr>
						<th>Monitor</th>
						<th>Service</th>
						<th>Last Check</th>
						<th>Status</th>
						<th className='text-right'>Events</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>
							<a href='#' className='table-link'>
								MON_1001
							</a>
						</td>
						<td>Auth Gateway</td>
						<td>10:42 / 1/5/2025</td>
						<td>
							<span className='tag tag--danger'>Down</span>
						</td>
						<td className='text-right'>23</td>
					</tr>
					<tr>
						<td>
							<a href='#' className='table-link'>
								MON_1002
							</a>
						</td>
						<td>API Gateway</td>
						<td>10:40 / 1/5/2025</td>
						<td>
							<span className='tag tag--success'>OK</span>
						</td>
						<td className='text-right'>5</td>
					</tr>
				</tbody>
			</table>
		</div>
	);
};
