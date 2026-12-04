export const getAllCuisine = async () => {
	const response = await fetch(
		`${process.env.RECIPE_API_URL}recipes?limit=0&select=cuisine`,
		{
			next: {
				revalidate: 3600,
			},
		},
	);
	if (!response.ok) {
		throw new Error("Failed to load cuisines");
	}
	return await response.json();
};

export const getTopCuisines = async (count = 5) => {
	const cuisines = await getAllCuisine();
	const counts = cuisines.recipes.reduce((sum, recipe) => {
		sum[recipe.cuisine] = sum[recipe.cuisine] + 1 || 1;
		return sum;
	}, {});
	const names = Object.keys(counts);
	names.sort((a, b) => counts[b] - counts[a]);

	return names.slice(0, count).map((name) => {
		return { name, count: counts[name] };
	});
};

export const getRecipes = async (limit = 9, skip = 0) => {
	const response = await fetch(
		`${process.env.RECIPE_API_URL}recipes?limit=${limit}&skip=${skip}`,
		{
			next: {
				revalidate: 3600,
			},
		},
	);
	if (!response.ok) {
		throw new Error("Failed to load recipes");
	}
	return await response.json();
};
export const getRecipeById = async (id) => {
	const response = await fetch(`${process.env.RECIPE_API_URL}recipes/${id}`);
	if (response.status === 404) {
		return false;
	}
	if (!response.ok) {
		throw new Error("Failed to load recipe");
	}
	return await response.json();
};

export const getRecipeByTag = async (tag) => {
	const response = await fetch(
		`${process.env.RECIPE_API_URL}recipes/tag/${tag}`,
		{
			next: {
				revalidate: 3600,
			},
		},
	);
	if (!response.ok) {
		throw new Error("Failed to load recipes for tag");
	}
	const data = await response.json();
	if (data.recipes.length === 0) {
		return false;
	}
	return data;
};

export const getAllRecipes = async () => {
	const response = await fetch(`${process.env.RECIPE_API_URL}recipes?limit=0`, {
		next: {
			revalidate: 3600,
		},
	});
	if (!response.ok) {
		throw new Error("Failed to load recipes");
	}

	return await response.json();
};

export const getRecipeByMealType = async (type) => {
	const response = await fetch(
		`${process.env.RECIPE_API_URL}recipes/meal-type/${type}`,
		{
			next: {
				revalidate: 3600,
			},
		},
	);
	if (!response.ok) {
		throw new Error("Failed to load recipes for meal type");
	}
	const data = await response.json();
	if (data.recipes.length === 0) {
		return false;
	}
	return data;
};
