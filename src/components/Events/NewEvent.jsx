import { Link, useNavigate } from 'react-router-dom';

import Modal from '../UI/Modal.jsx';
import EventForm from './EventForm.jsx';
import { useMutation } from '@tanstack/react-query';
import { createNewEvent } from '../../http/index.js';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import queryClient from '../../query/index.js';

export default function NewEvent() {
	const navigate = useNavigate();

	const { mutate, isPending, error } = useMutation({
		mutationFn: createNewEvent,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['events'] });
			navigate('/');
		},
	});

	function handleSubmit(formData) {
		mutate({ event: formData });
	}

	return (
		<Modal onClose={() => navigate('../')}>
			<EventForm onSubmit={handleSubmit}>
				{isPending ? (
					'Submitting...'
				) : (
					<>
						<Link to="../" className="button-text">
							Cancel
						</Link>
						<button type="submit" className="button">
							Create
						</button>
					</>
				)}
			</EventForm>
			{error && (
				<ErrorBlock
					title="Failed to create event"
					message={
						error.info?.message ??
						'Failed to create event, check your inputs and/or try again later'
					}
				/>
			)}
		</Modal>
	);
}
