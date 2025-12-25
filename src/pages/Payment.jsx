import { Card, Button, Form, Row, Col, Image } from "react-bootstrap";
import { useContext, useState } from "react";
import "../css/paymentpage.css"
import { useNavigate, useParams } from "react-router-dom";
import { CourseContext } from "../contexts/Courses.context";
import { useEffect } from "react";
import { PaymentContext } from "../contexts/Payment.context";
import toast from "react-hot-toast";

export default function CoursePaymentPage() {
  
  const { setCourseInfoById, getCourseIdFromDetails } = useContext(CourseContext)
  const {createEnroll} = useContext(PaymentContext)
  
  const navigate = useNavigate()
  
  const [method, setMethod] = useState("bkash");
  const [data, setData] = useState({
    account_number: '',
    account_type: '',
    transaction_id: '',
    amount: ''
  })
  
  const {course_id} = useParams()
  
  // console.log(getCourseIdFromDetails)
  
  useEffect(()=>{
    if(course_id){
      setCourseInfoById(course_id)
    }
  },[course_id])
  
  const handleChange = (e) =>{
    setData({
      ...data,
      [e.target.name] : e.target.value
    })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const { account_number, account_type, transaction_id, amount} = data
    try{
      const data = await createEnroll(account_number, account_type, amount, method, transaction_id, course_id)
      toast.success(data.message)
      navigate('/dashboard')
    }catch(err){
      console.log(err)
    }
  }

  const paymentOptions = [
    { name: "bKash", value: "bkash", logo: "https://download.logo.wine/logo/BKash/BKash-Logo.wine.png" },
    { name: "Nagad", value: "nagad", logo: "https://seeklogo.com/images/N/nagad-logo-16F3F1E6E0-seeklogo.com.png" },
    { name: "Rocket", value: "rocket", logo: "https://upload.wikimedia.org/wikipedia/en/0/09/Dutch-Bangla_Bank_Rocket_logo.png" },
    { name: "Upay", value: "upay", logo: "https://upload.wikimedia.org/wikipedia/en/1/1a/Upay_logo.png" },
    { name: "Card / Other", value: "card", logo: "https://cdn-icons-png.flaticon.com/512/2331/2331940.png" },
  ];

  return (
    <div className="payment-page py-5">
      <div className="container">
        <Row className="g-4 justify-content-center">
          {/* Course Summary */}
          <Col lg={7}>
            <Card className="shadow-sm border-0 p-3 rounded-4">
              <Row>
                <Col md={5}>
                  <Image
                    src={getCourseIdFromDetails?.image}
                    alt={getCourseIdFromDetails?.title}
                    fluid
                    rounded
                    className="h-100 object-fit-cover"
                  />
                </Col>
                <Col md={7}>
                  <h3 className="fw-bold">{getCourseIdFromDetails?.title}</h3>
                  <p className="text-muted mb-1">By {getCourseIdFromDetails?.instructor_name}</p>
                  <p className="text-muted mb-2">⏱ {getCourseIdFromDetails?.duration}</p>
                  <p>{getCourseIdFromDetails?.description.slice(0, 150)}...</p>
                  <h4 className="fw-bold text-primary mt-3">
                    ৳{getCourseIdFromDetails?.price.toLocaleString()}
                  </h4>
                </Col>
              </Row>
            </Card>

            {/* Payment Method Form */}
            <Card className="shadow-sm border-0 mt-4 p-4 rounded-4">
              <h5 className="fw-bold mb-3">Select Payment Method</h5>

              <div className="d-flex flex-wrap gap-3 mb-4">
                {paymentOptions.map((opt) => (
                  <div
                    key={opt.value}
                    onClick={() => setMethod(opt.value)}
                    className={`payment-option ${
                      method === opt.value ? "active" : ""
                    }`}
                  >
                    <img src={opt.logo} alt={opt.name} />
                    <span>{opt.name}</span>
                  </div>
                ))}
              </div>

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Account Number</Form.Label>
                    <Form.Control
                      onChange={handleChange}
                      name="account_number"
                      type="text"
                      placeholder="e.g. 017XXXXXXXX"
                      value={data.account_number}
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Account Type</Form.Label>
                    <Form.Select name="account_type" onChange={handleChange} value={data.account_type}>
                      <option value="">Select type</option>
                      <option value="personal">Personal</option>
                      <option value="agent">Agent</option>
                      <option value="merchant">Merchant</option>
                    </Form.Select>
                  </Col>
                </Row>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label>Transaction ID</Form.Label>
                    <Form.Control
                      onChange={handleChange}
                      type="text"
                      placeholder="e.g. TXN12345ABC"
                      name="transaction_id"
                      value={data.transaction_id}
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label>Paid Amount (৳)</Form.Label>
                    <Form.Control
                      onChange={handleChange}
                      name="amount"
                      type="number"
                      value={data.amount}
                    />
                  </Col>
                </Row>

                {/* <Form.Group className="mb-3">
                  <Form.Label>Your Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" />
                </Form.Group>*/}

                <Button
                  variant="primary"
                  size="lg"
                  className="w-100 rounded-3 mt-2"
                  type="type"
                >
                  Submit Payment Info
                </Button>

                <p className="text-center mt-3 text-muted small">
                  🔒 We’ll verify your payment manually within a few hours.  
                  Please make sure your transaction ID is correct.
                </p>
              </Form>
            </Card>
          </Col>

          {/* Payment Summary */}
          <Col lg={4}>
            <Card className="shadow-sm border-0 p-4 rounded-4 sticky-top">
              <h5 className="fw-bold mb-3">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Course Price</span>
                <span>৳{getCourseIdFromDetails?.price.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Discount</span>
                <span>-৳ 0</span>
              </div>
              <div className="d-flex justify-content-between fw-bold border-top pt-2">
                <span>Total</span>
                <span>৳{(Number(getCourseIdFromDetails?.price) - 0).toLocaleString()}</span>
              </div>
              <Button variant="success" size="lg" className="w-100 mt-4 rounded-3">
                Confirm & Pay
              </Button>
              <p className="text-center mt-3 text-muted small">
                By confirming, you agree to our{" "}
                <a href="/terms" className="text-decoration-none">
                  Terms & Conditions
                </a>
              </p>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
