import RecipeCard from "@/components/RecipeCard";
import PageHeader from "@/components/PageHeader";
import { getRecipeByTag } from "@/services/recipeService";
import { Col, Row } from "react-bootstrap";
import { notFound } from "next/navigation";

const TagsPage = async ({ params }) => {
	const paramsResponse = await params;
	const tag = decodeURIComponent(paramsResponse.tag);
	const data = await getRecipeByTag(tag);
	if (!data) notFound();
	return (
		<>
			<PageHeader
				eyebrow="Tag"
				title={`Recipes tagged "${tag}"`}
				subtitle={`${data.total} ${data.total === 1 ? "recipe" : "recipes"}`}
			/>

			<Row xs={1} sm={2} xl={3} className="recipe-grid g-4">
				{data.recipes.map((recipe) => {
					return (
						<Col key={recipe.id}>
							<RecipeCard recipe={recipe} />
						</Col>
					);
				})}
			</Row>
		</>
	);
};

export default TagsPage;
