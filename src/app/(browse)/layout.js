import BrowseSidebar from "@/components/BrowseSidebar";
import { getTopCuisines } from "@/services/recipeService";
import { Col, Row } from "react-bootstrap";

const Layout = async ({ children }) => {
	const cuisines = await getTopCuisines(6);
	return (
		<Row className="g-4 g-xl-5">
			<Col lg={3}>
				<BrowseSidebar cuisines={cuisines} />
			</Col>
			<Col lg={9}>{children}</Col>
		</Row>
	);
};
export default Layout;
