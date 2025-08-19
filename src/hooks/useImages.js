import { useQuery } from '@tanstack/react-query';
import { fetchSelectableImages } from '../http';

const useImages = () =>
	useQuery({
		queryKey: ['events', 'images'],
		queryFn: ({ signal }) => fetchSelectableImages(signal),
	});

export default useImages;
