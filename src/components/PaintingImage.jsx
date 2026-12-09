import { paintingImg } from "../utils/images.js";

function PaintingImage({ painting, size, square = false, className = "" }) {
  return (
    <img
      src={paintingImg(painting.imageFileName, size, square)}
      alt={painting.title}
      loading="lazy"
      className={className}
    />
  );
}

export { PaintingImage };
