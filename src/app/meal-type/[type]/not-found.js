import NotFound from "@/components/NotFound";

const MealTypeNotFound = () => {
	return (
		<NotFound
			title={`Meal type not found`}
			message="The recipes for meal type you are looking for do not exist or have been removed"
		/>
	);
};
export default MealTypeNotFound;
