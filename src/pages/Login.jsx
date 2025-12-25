import { useContext, useState } from "react";
import { Form, Button, Card, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "../css/auth.css";
import { AuthContext } from "../contexts/Auth.context";
import toast from "react-hot-toast";

export default function LoginPage() {
  const {loginUser, setUserloged} = useContext(AuthContext)
  const [form, setForm] = useState({ email: "", password: "" });
  const [actionLoading, setActionLoading] = useState(false)

  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      setActionLoading(true)
      const data = await loginUser(form.email, form.password)

      if(data.status){
        toast.success(data.message)
        setUserloged(prev => prev + 1)
        navigate('/')
      }else{
        toast.error(data.message)
      }

    }catch(err){
      console.log(err);
      toast.error('Login failed')
    }finally{
      setActionLoading(false)
    }
  };

  return (
    <div className="auth-page d-flex align-items-center justify-content-center">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="auth-card shadow-lg p-4">
              <h3 className="text-center mb-3 fw-bold">Welcome Back 👋</h3>
              <p className="text-center text-muted mb-4">Login to your EduLearn account</p>

              <Form onSubmit={handleSubmit}>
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
                    placeholder="Enter password"
                    required
                  />
                </Form.Group>

                <div className="d-flex justify-content-between mb-3">
                  <Form.Check type="checkbox" label="Remember me" />
                  <Link to="/forgot-password" className="small text-decoration-none">
                    Forgot password?
                  </Link>
                </div>

                <Button
                  disabled={actionLoading}
                  variant="primary"
                  type="submit"
                  className="w-100 mb-3 d-flex justify-content-center align-items-center"
                >
                  {actionLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" />
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </Button>

                <p className="text-center mb-0">
                  Don’t have an account?{" "}
                  <Link to="/register" className="fw-semibold text-primary">
                    Register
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
