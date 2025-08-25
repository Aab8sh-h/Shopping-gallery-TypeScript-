import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import products from "../data/products.json";
import type { Product } from "../types";
import FavoriteButton from "./FavouriteButton";
import "../assets/style/style.css";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product: Product | undefined = products.find(
    (item) => item.id === parseInt(id || "", 10)
  );

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <Container className="product-details mt-4">
      <Button variant="secondary" onClick={() => navigate(-1)} className="mb-3">
        ← Back
      </Button>
      <Row className="align-items-center">
        <Col md={6}>
          <img
            src={product.url}
            alt={product.title}
            className="product-detail-img"
          />
        </Col>
        <Col md={6}>
          <h2>{product.title}</h2>
          <p>{product.longDescription || product.description}</p>
          <div className="mt-3">
            <FavoriteButton productId={product.id} />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetails;
