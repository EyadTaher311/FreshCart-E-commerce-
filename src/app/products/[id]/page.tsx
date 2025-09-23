import ProductDetailsClient from "./ProductDetailsClient";

interface PageProps {
  params: {
    id: string;
  };
}


const ProductPage = ({ params }: { params: { id: string } }) => {
  return <ProductDetailsClient params={params} />;
};

export default ProductPage;
