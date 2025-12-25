import "../css/contact.css"
import { useState } from "react"
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };


  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h1 className="mb-4 text-center">Contact Us</h1>
          <p className="text-center mb-4">Have questions? We'd love to hear from you.</p>

          {submitted && <Alert variant="success">Your message has been sent!</Alert>}

          <Form onSubmit={handleSubmit} className="shadow-sm p-4 rounded bg-light">
            <Form.Group className="mb-3" controlId="contactName">
              <Form.Label>Name</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Enter your name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="contactEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="Enter your email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="contactMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={5} 
                placeholder="Write your message..." 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                required 
              />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100">Send Message</Button>
          </Form>

          <div className="mt-5 text-center">
            <p>Email: support@edulearn.com | Phone: +123 456 7890</p>
            <p>Address: 123 Edu Street, London, UK</p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactPage;
