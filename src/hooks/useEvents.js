import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../http";

const useEvents = () => useQuery({
	queryKey: ['events'],
	queryFn: fetchEvents
});

export default useEvents;
