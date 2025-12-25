import "../css/notfound.css"
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <Container className="text-center my-5 py-5">
      <h1 className="display-1 fw-bold mb-4 text-primary">404</h1>
      <h2 className="mb-3">Oops! Page Not Found</h2>
      <p className="mb-4">The page you are looking for does not exist or has been moved.</p>
      <Button as={Link} to="/" variant="primary" size="lg">Go Back Home</Button>
    </Container>
  );
};

export default NotFoundPage;
