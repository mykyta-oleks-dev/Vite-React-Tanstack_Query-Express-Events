import { useQuery } from '@tanstack/react-query';
import { fetchEventsList } from '../http';

const useEventsList = (search) =>
	useQuery({
		queryKey: search ? ['events', { search }] : ['events'],
		queryFn: ({ signal }) => fetchEventsList(search, signal),
	});

export default useEventsList;
