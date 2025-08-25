import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import itemsData from "../data/products.json";
import FavoriteButton from "./FavouriteButton";
import type { Product } from "../types";

const ProductGallery: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredItems, setFilteredItems] = useState<Product[]>(itemsData);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const favorites: number[] = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const filtered = itemsData.filter(({ title, id }) => {
      const matchesSearch = title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const isFavorite = favorites.includes(id);
      return matchesSearch && (!showOnlyFavorites || isFavorite);
    });

    setFilteredItems(filtered);
  }, [searchTerm, showOnlyFavorites]);

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  return (
    <Container>
      <div className="d-flex align-items-center justify-content-between mb-4">
        <Form.Control
          type="text"
          placeholder="Search products..."
          className="me-2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleSearchKeyDown}
          style={{ maxWidth: "300px" }}
        />
        <button
          onClick={() => setShowOnlyFavorites((prev) => !prev)}
          className="btn p-2 border-0 bg-transparent"
          style={{
            fontSize: "1.5rem",
            color: showOnlyFavorites ? "red" : "gray",
          }}
          aria-label="Toggle favorite filter"
        >
          {showOnlyFavorites ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>

      <Row>
        {filteredItems.map((item) => (
          <Col key={item.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={item.url}
                alt={item.title}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{item.title}</Card.Title>
                <Card.Text className="text-truncate">
                  {item.description}
                </Card.Text>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <Button
                    variant="primary"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    View
                  </Button>
                  <FavoriteButton productId={item.id} />
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductGallery;
