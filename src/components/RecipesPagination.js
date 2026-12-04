import Link from "next/link";
const RecipesPagination = ({ currentPage, totalPages }) => {
	const isFirstPage = currentPage === 1;
	const isLastPage = currentPage === totalPages;
	return (
		<nav aria-label="Recipes pages" className="mt-5">
			<ul className="pagination justify-content-between align-items-center gap-3 surface p-2 mb-0">
				<li className={`page-item ${isFirstPage ? "disabled" : ""}`}>
					{isFirstPage ? (
						<span className="page-link rounded-pill border-0 px-3 fw-medium">
							« Previous
						</span>
					) : (
						<Link
							href={`/recipes?page=${currentPage - 1}`}
							className="page-link rounded-pill border-0 px-3 fw-medium"
						>
							« Previous
						</Link>
					)}
				</li>

				<li className="text-secondary small">
					Page <span className="fw-bold text-body">{currentPage}</span> of{" "}
					{totalPages}
				</li>

				<li className={`page-item ${isLastPage ? "disabled" : ""}`}>
					{isLastPage ? (
						<span className="page-link rounded-pill border-0 px-3 fw-medium">
							Next »
						</span>
					) : (
						<Link
							href={`/recipes?page=${currentPage + 1}`}
							className="page-link rounded-pill border-0 px-3 fw-medium"
						>
							Next »
						</Link>
					)}
				</li>
			</ul>
		</nav>
	);
};

export default RecipesPagination;
