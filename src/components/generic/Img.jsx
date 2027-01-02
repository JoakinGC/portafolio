// Imagen con carga diferida. Centralizada para poder cambiarla por next/image.
const Img = ({ alt = "", ...props }) => (
  <img alt={alt} loading="lazy" decoding="async" {...props} />
);

export default Img;
