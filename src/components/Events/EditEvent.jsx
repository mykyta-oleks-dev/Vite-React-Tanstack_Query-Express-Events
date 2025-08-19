import { Link, useNavigate, useParams } from 'react-router-dom';

import Modal from '../UI/Modal.jsx';
import EventForm from './EventForm.jsx';
import useEvent from '../../hooks/useEvent.js';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import { useMutation } from '@tanstack/react-query';
import { updateEvent } from '../../http/index.js';
import queryClient from '../../query/index.js';
import LoadingIndicator from '../UI/LoadingIndicator.jsx';

export default function EditEvent() {
	const navigate = useNavigate();

	const { id } = useParams();

	const { data, isPending, error } = useEvent(id);

	const { mutate } = useMutation({
		mutationFn: updateEvent,
		onMutate: async ({ eventData }) => {
			await queryClient.cancelQueries({ queryKey: ['events', id] });

			const oldEvent = queryClient.getQueryData(['events', id]);
			queryClient.setQueryData(['events', id], eventData);

			return {
				oldEvent,
			};
		},
		onError: (error, data, context) => {
			queryClient.setQueryData(['events', id], context.oldEvent);
		},
		onSettled: () => {
			queryClient.invalidateQueries(['events', id]);
		},
	});

	function handleSubmit(formData) {
		mutate({ id, eventData: formData });
		navigate('../');
	}

	function handleClose() {
		navigate('../');
	}

	return (
		<Modal onClose={handleClose}>
			{isPending && (
				<div className="center">
					<LoadingIndicator />
				</div>
			)}
			{error && (
				<ErrorBlock
					title="Failed to load event to edit"
					message={
						error.info?.message ??
						'Failed to load event, check your inputs and/or try again later'
					}
				/>
			)}
			{!isPending && (
				<EventForm inputData={data} onSubmit={handleSubmit}>
					<Link to="../" className="button-text">
						Cancel
					</Link>
					<button type="submit" className="button">
						Update
					</button>
				</EventForm>
			)}
		</Modal>
	);
}
