import { useQuery } from '@tanstack/react-query';
import { fetchEvents } from '../http';

const useEvents = (search) =>
	useQuery({
		queryKey: search ? ['events', search] : ['events'],
		queryFn: ({ signal }) => fetchEvents(search, signal),
	});

export default useEvents;
