import NotFound from "@/components/NotFound";

const TagNotFound = () => {
	return (
		<NotFound
			title="Tag not found"
			message="The recipes for tag you are looking for do not exist or have been removed"
		/>
	);
};
export default TagNotFound;
