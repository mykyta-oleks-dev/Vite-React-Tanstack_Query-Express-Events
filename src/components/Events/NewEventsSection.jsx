import LoadingIndicator from '../UI/LoadingIndicator.jsx';
import ErrorBlock from '../UI/ErrorBlock.jsx';
import EventItem from './EventItem.jsx';
import useEventsList from '../../hooks/useEventsList.js';

export default function NewEventsSection() {
	const { data, isPending: isLoading, error } = useEventsList({ max: 3 });

	let content;

	if (isLoading) {
		content = (
			<div className="center">
				<LoadingIndicator />
			</div>
		);
	}

	if (error) {
		content = (
			<ErrorBlock
				title="An error occurred"
				message={error.info?.message ?? 'Failed to fetch events.'}
			/>
		);
	}

	if (data) {
		content = (
			<ul className="events-list">
				{data.map((event) => (
					<li key={event.id}>
						<EventItem event={event} />
					</li>
				))}
			</ul>
		);
	}

	return (
		<section className="content-section" id="new-events-section">
			<header>
				<h2>Recently added events</h2>
			</header>
			{content}
		</section>
	);
}
