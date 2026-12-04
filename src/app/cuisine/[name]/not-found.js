import NotFound from "@/components/NotFound";

const CuisineNotFound = () => {
	return (
		<NotFound
			title={`Cuisine not found`}
			message="The recipes for cuisine you are looking for do not exist or have been removed"
		/>
	);
};
export default CuisineNotFound;
