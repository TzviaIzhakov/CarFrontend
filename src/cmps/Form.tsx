export const Form = () => {
	return (
		<div className='form-card'>
			<h2 className='form-card__title'>New Monitoring Entry</h2>

			<form className='form'>
				<div className='form-field'>
					<label className='form-label' htmlFor='monitorName'>
						Monitor name
					</label>
					<input id='monitorName' name='monitorName' type='text' className='form-input' placeholder='Enter monitor name' />
				</div>

				<div className='form-field'>
					<label className='form-label' htmlFor='service'>
						Service
					</label>
					<input id='service' name='service' type='text' className='form-input' placeholder='Enter service name' />
				</div>

				<div className='form-field'>
					<label className='form-label' htmlFor='timestamp'>
						Timestamp
					</label>
					<input id='timestamp' name='timestamp' type='datetime-local' className='form-input' />
				</div>

				<div className='form-field'>
					<label className='form-label' htmlFor='status'>
						Status
					</label>
					<select id='status' name='status' className='form-input'>
						<option value='OK'>OK</option>
						<option value='DEGRADED'>Degraded</option>
						<option value='DOWN'>Down</option>
					</select>
				</div>

				<div className='form-field'>
					<label className='form-label' htmlFor='notes'>
						Notes
					</label>
					<textarea id='notes' name='notes' className='form-input form-input--textarea' placeholder='Optional notes...' />
				</div>

				<div className='form-checkbox'>
					<label>
						<input type='checkbox' name='isCritical' />
						Mark as critical event
					</label>
				</div>

				<div className='form-actions'>
					<button type='submit' className='btn btn-primary'>
						Save Monitoring Entry
					</button>
				</div>

				<p className='form-footer'>This entry will be added to the monitoring table.</p>
			</form>
		</div>
	);
};
