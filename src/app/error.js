"use client";

import Link from "next/link";
import { Button } from "react-bootstrap";

const ErrorPage = ({ error, retry }) => {
	return (
		<div className="d-flex justify-content-center py-5 fade-in">
			<div className="surface text-center p-4 p-md-5" style={{ maxWidth: 520 }}>
				<div
					className="bg-danger-subtle rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
					style={{ width: 96, height: 96, fontSize: "2.8rem" }}
				>
					🔥
				</div>
				<p className="eyebrow text-danger mb-1">Error</p>
				<h1 className="fs-2 fw-bold">Something went wrong</h1>
				<p className="text-secondary">
					We couldn&apos;t load the recipes right now. Please try again in a
					moment.
				</p>

				<div className="d-flex flex-wrap justify-content-center gap-2 mt-3">
					<Button
						onClick={() => retry()}
						variant="primary"
						className="rounded-pill px-4"
					>
						Try again
					</Button>
					<Link
						href="/"
						className="btn btn-outline-secondary rounded-pill px-4"
					>
						Back to home
					</Link>
				</div>
			</div>
		</div>
	);
};

export default ErrorPage;
