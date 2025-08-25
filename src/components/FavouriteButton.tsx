import React, { useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import type { FavoriteButtonProps } from "../types"; // ✅ Use shared type

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ productId }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const storedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );
    setIsFavorite(storedFavorites.includes(productId));
  }, [productId]);

  const toggleFavorite = () => {
    const storedFavorites = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    const updatedFavorites = storedFavorites.includes(productId)
      ? storedFavorites.filter((id: number) => id !== productId)
      : [...storedFavorites, productId];

    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <button
      onClick={toggleFavorite}
      className="btn p-0 border-0 bg-transparent"
      aria-label="Toggle favorite"
      style={{ fontSize: "1.3rem", color: isFavorite ? "red" : "gray" }}
    >
      {isFavorite ? <FaHeart /> : <FaRegHeart />}
    </button>
  );
};

export default FavoriteButton;
