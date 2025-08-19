import { useQuery } from '@tanstack/react-query';
import { fetchSelectableImages } from '../http';

const useImages = () =>
	useQuery({
		queryKey: ['events', 'images'],
		queryFn: ({ signal }) => fetchSelectableImages(signal),
		staleTime: 10000
	});

export default useImages;
