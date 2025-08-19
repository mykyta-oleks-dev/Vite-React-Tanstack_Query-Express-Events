import { useQuery } from '@tanstack/react-query';
import { fetchEventsList } from '../http';

const useEventsList = (searchParams) =>
	useQuery({
		queryKey: searchParams ? ['events', searchParams] : ['events'],
		queryFn: ({ signal }) => fetchEventsList(searchParams, signal),
		placeholderData: (prev) => prev,
	});

export default useEventsList;
