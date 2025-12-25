import { useContext, useState } from "react";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "../css/auth.css";
import { AuthContext } from "../contexts/Auth.context";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const {userRegistration} = useContext(AuthContext)
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const {name, email, password, confirmPassword} = form
    if(password !== confirmPassword){
      toast.error('Password missmatch')
    }
    try{
      const data = await userRegistration(name, email, password)
      if(data?.data?.status){
        navigate('/dashboard')
      }
    }catch(err){
      console.log(err)
      toast.error("Something went wrong")
    }
  };

  return (
    <div className="auth-page d-flex align-items-center justify-content-center">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="auth-card shadow-lg p-4">
              <h3 className="text-center mb-3 fw-bold">Create an Account ✨</h3>
              <p className="text-center text-muted mb-4">
                Join EduLearn and start your learning journey
              </p>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create password"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formConfirmPassword">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter password"
                    required
                  />
                </Form.Group>

                <Button variant="success" type="submit" className="w-100 mb-3">
                  Create Account
                </Button>

                <p className="text-center mb-0">
                  Already have an account?{" "}
                  <Link to="/login" className="fw-semibold text-primary">
                    Login
                  </Link>
                </p>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
