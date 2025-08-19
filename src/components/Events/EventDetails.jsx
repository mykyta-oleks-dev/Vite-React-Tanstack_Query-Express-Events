import { Link, Outlet, useNavigate, useParams } from 'react-router-dom';

import Header from '../Header.jsx';
import useEvent from '../../hooks/useEvent.js';
import LoadingIndicator from '../UI/LoadingIndicator.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import { useMutation } from '@tanstack/react-query';
import { deleteEvent } from '../../http/index.js';
import queryClient from '../../query/index.js';
import { useState } from 'react';
import Modal from '../UI/Modal.jsx';

export default function EventDetails() {
	const { id } = useParams();
	const { data, isPending, error } = useEvent(id);
	const navigate = useNavigate();

	const [isDeleting, setIsDeleting] = useState(false);

	const {
		mutate,
		isPending: isPendingDelete,
		error: errorDelete,
	} = useMutation({
		mutationFn: () => deleteEvent(id),
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ['events'],
				refetchType: 'none',
			});
			navigate('/');
		},
	});

	console.log(errorDelete);

	const handleStartDeleting = () => {
		setIsDeleting(true);
	};

	const handleStopDeleting = () => {
		setIsDeleting(false);
	};

	const handleDelete = () => {
		mutate();
	};

	return (
		<>
			{isDeleting && (
				<Modal onClose={handleStopDeleting}>
					{isPendingDelete ? (
						<>
							<h2>Deleting...</h2>
							<p>Please wait</p>
						</>
					) : (
						<>
							<h2>Are you sure?</h2>
							<p>This action is irreversible.</p>
							<div className="form-actions">
								<button
									type="button"
									className="button-text"
									onClick={handleStopDeleting}
								>
									Cancel
								</button>
								<button
									type="button"
									className="button"
									onClick={handleDelete}
									disabled={isPendingDelete}
								>
									Delete
								</button>
							</div>
						</>
					)}
					{errorDelete && (
						<ErrorBlock
							title="Failed to delete an event"
							message={
								errorDelete.info?.message ??
								'Please try again later'
							}
						/>
					)}
				</Modal>
			)}
			<Outlet />
			<Header>
				<Link to="/events" className="nav-item">
					View all Events
				</Link>
			</Header>
			{isPending && (
				<div className="center">
					<LoadingIndicator />
				</div>
			)}
			{error && (
				<ErrorBlock
					title="Failed to fetch an event"
					message={error.info?.message ?? 'Please try again later'}
				/>
			)}
			{data && (
				<article id="event-details">
					<header>
						<h1>{data.title}</h1>
						<nav>
							<button onClick={handleStartDeleting}>
								Delete
							</button>
							<Link to="edit">Edit</Link>
						</nav>
					</header>
					<div id="event-details-content">
						<img
							src={`http://localhost:3000/${data.image}`}
							alt={data.title}
						/>
						<div id="event-details-info">
							<div>
								<p id="event-details-location">
									{data.location}
								</p>
								<time dateTime={`Todo-DateT$Todo-Time`}>
									{data.date} @ {data.time}
								</time>
							</div>
							<p id="event-details-description">
								{data.description}
							</p>
						</div>
					</div>
				</article>
			)}
		</>
	);
}
