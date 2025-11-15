import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Col,
  Container,
  Form,
  ListGroup,
  Navbar,
  Offcanvas,
  Row,
  Spinner,
} from 'react-bootstrap';
import ProductCard from './components/ProductCard';
import { fetchProducts, submitOrder } from './api';
import type { CartItem, CustomerInfo, Product } from './types';

const formatPrice = (value: number) => `\u20BA${value.toLocaleString('en-US')}`;

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [customer, setCustomer] = useState<CustomerInfo>({
    name: '',
    email: '',
    address: '',
  });
  const [orderFeedback, setOrderFeedback] = useState<{
    variant: 'success' | 'danger';
    message: string;
  } | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError('Failed to load products.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.product._id === product._id);
      if (existing) {
        return current.map((item) =>
          item.product._id === product._id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...current, { product, qty: 1 }];
    });
    setShowCart(true);
  };

  const handleQtyChange = (productId: string, delta: number) => {
    setCartItems((current) =>
      current
        .map((item) => {
          if (item.product._id !== productId) {
            return item;
          }
          const nextQty = item.qty + delta;
          return nextQty > 0 ? { ...item, qty: nextQty } : null;
        })
        .filter((item): item is CartItem => Boolean(item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((current) =>
      current.filter((item) => item.product._id !== productId)
    );
  };

  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.price * item.qty,
        0
      ),
    [cartItems]
  );

  const handleCustomerChange = (
    field: keyof CustomerInfo,
    value: string
  ) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cartItems.length) {
      setOrderFeedback({
        variant: 'danger',
        message: 'Add at least one product before placing an order.',
      });
      return;
    }

    try {
      await submitOrder({
        items: cartItems.map((item) => ({
          product: item.product._id,
          qty: item.qty,
        })),
        customer,
        totalPrice: cartTotal,
      });
      setOrderFeedback({
        variant: 'success',
        message: 'Your order has been placed successfully!',
      });
      setCartItems([]);
      setCustomer({ name: '', email: '', address: '' });
      setShowCart(false);
    } catch (err) {
      setOrderFeedback({
        variant: 'danger',
        message: 'Something went wrong while creating your order.',
      });
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="md" fixed="top" className="px-3">
        <Navbar.Brand className="fw-bold text-uppercase">
          Minimal Shop
        </Navbar.Brand>
        <Button
          variant="outline-light"
          className="ms-auto position-relative"
          onClick={() => setShowCart(true)}
        >
          Cart
          <Badge bg="danger" className="ms-2">
            {cartItems.reduce((sum, item) => sum + item.qty, 0)}
          </Badge>
        </Button>
      </Navbar>

      <div className="hero-section text-center text-white">
        <Container className="py-5">
          <h1 className="display-5 fw-bold">Sleek & Minimal Commerce</h1>
          <p className="lead">
            Discover curated items presented with a clean Bootstrap interface.
          </p>
        </Container>
      </div>

      <Container className="py-5">
        {orderFeedback && (
          <Alert
            variant={orderFeedback.variant}
            onClose={() => setOrderFeedback(null)}
            dismissible
          >
            {orderFeedback.message}
          </Alert>
        )}

        {loading && (
          <div className="text-center my-5">
            <Spinner animation="border" role="status" />
            <p className="mt-3">Loading products...</p>
          </div>
        )}

        {error && (
          <Alert variant="danger" className="my-4">
            {error}
          </Alert>
        )}

        {!loading && !error && (
          <Row className="g-4">
            {products.map((product) => (
              <Col key={product._id} xs={12} md={6} lg={4}>
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </Col>
            ))}
          </Row>
        )}
      </Container>

      <Offcanvas
        placement="end"
        show={showCart}
        onHide={() => setShowCart(false)}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Your Cart</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {!cartItems.length ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              <ListGroup className="mb-4">
                {cartItems.map((item) => (
                  <ListGroup.Item
                    key={item.product._id}
                    className="d-flex align-items-center gap-3"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="cart-thumb"
                    />
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{item.product.name}</h6>
                      <small className="text-muted">
                        {formatPrice(item.product.price)}
                      </small>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleQtyChange(item.product._id, -1)}
                      >
                        -
                      </Button>
                      <span>{item.qty}</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => handleQtyChange(item.product._id, 1)}
                      >
                        +
                      </Button>
                    </div>
                    <Button
                      variant="link"
                      className="text-danger text-decoration-none"
                      onClick={() => handleRemoveItem(item.product._id)}
                    >
                      Remove
                    </Button>
                  </ListGroup.Item>
                ))}
              </ListGroup>

              <div className="d-flex justify-content-between mb-4">
                <span className="fw-semibold">Total:</span>
                <span className="fs-5">{formatPrice(cartTotal)}</span>
              </div>

              <Form onSubmit={handleSubmitOrder}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    value={customer.name}
                    onChange={(e) =>
                      handleCustomerChange('name', e.currentTarget.value)
                    }
                    placeholder="e.g. Jane Doe"
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={customer.email}
                    onChange={(e) =>
                      handleCustomerChange('email', e.currentTarget.value)
                    }
                    placeholder="name@example.com"
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={customer.address}
                    onChange={(e) =>
                      handleCustomerChange('address', e.currentTarget.value)
                    }
                    placeholder="Shipping address"
                    required
                  />
                </Form.Group>
                <Button type="submit" className="w-100" disabled={!cartItems.length}>
                  Place Order
                </Button>
              </Form>
            </>
          )}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default App;
