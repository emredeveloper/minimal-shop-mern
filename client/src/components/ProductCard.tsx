import { Button, Card } from 'react-bootstrap';
import type { Product } from '../types';

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <Card className="h-100 shadow-sm product-card">
      <Card.Img variant="top" src={product.image} alt={product.name} />
      <Card.Body className="d-flex flex-column">
        <div className="mb-3">
          <Card.Subtitle className="text-muted text-uppercase">
            {product.brand}
          </Card.Subtitle>
          <Card.Title>{product.name}</Card.Title>
          <Card.Text className="text-muted small">
            {product.description}
          </Card.Text>
        </div>
        <div className="mt-auto d-flex align-items-center justify-content-between">
          <span className="fs-5 fw-semibold">
            ₺{product.price.toLocaleString('tr-TR')}
          </span>
          <Button onClick={() => onAddToCart(product)}>Sepete Ekle</Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
