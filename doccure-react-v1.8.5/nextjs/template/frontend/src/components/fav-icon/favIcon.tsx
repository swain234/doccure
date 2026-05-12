"use client";
import Link from "next/link";
import { useState } from "react";

type FavIconProps = {
  initial?: boolean;
};

const FavIcon: React.FC<FavIconProps> = ({ initial = false }) => {
  const [isFav, setIsFav] = useState(initial);

  return (
    <Link
      href="#"
      className="fav-icon"
      onClick={() => setIsFav((prev) => !prev)}
      aria-label="Add to favourites"
    >
      <i
        className={`fa ${isFav ? "fa-heart" : "fa-regular fa-heart"}`}
        style={{ color: isFav ? "red" : undefined }}
      />
    </Link>
  );
};

export default FavIcon;
