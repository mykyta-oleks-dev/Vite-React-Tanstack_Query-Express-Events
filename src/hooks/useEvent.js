import { useQuery } from '@tanstack/react-query';
import { fetchEvent } from '../http';

const useEvent = (id) =>
	useQuery({
		queryKey: ['events', id],
		queryFn: ({ signal }) => fetchEvent(id, signal),
	});

export default useEvent;
