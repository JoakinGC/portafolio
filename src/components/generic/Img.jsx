import Image from "next/image";

// next/image con las clases de siempre. Las importadas ya traen ancho y alto.
const Img = ({ alt = "", ...props }) => <Image alt={alt} {...props} />;

export default Img;
