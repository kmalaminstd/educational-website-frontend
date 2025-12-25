import { useContext } from "react";
import { Card, Table, Badge } from "react-bootstrap";
import { FaCreditCard, FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";
import { PaymentContext } from "../../contexts/Payment.context";
import { AuthContext } from "../../contexts/Auth.context";
import { useEffect } from "react";

export default function DashboardPaymentHistory() {
  
  const { user } = useContext(AuthContext)
  const { getPaymentList, paymentList, paymentOverview , userPaymentOverview} = useContext(PaymentContext)
  
  useEffect(()=>{
   if(user?.id){
     getPaymentList()
     paymentOverview(user.id)
   } 
  },[user?.id])
  
  
  // console.log(userPaymentOverview)
  
  const paymentData = [
    {
      id: "TXN001",
      course: "React Mastery Bootcamp",
      amount: 120,
      date: "2025-08-12",
      status: "Completed",
      method: "Credit Card",
    },
    {
      id: "TXN002",
      course: "Node.js API Development",
      amount: 99,
      date: "2025-09-05",
      status: "Pending",
      method: "PayPal",
    },
    {
      id: "TXN003",
      course: "UI/UX Design Fundamentals",
      amount: 85,
      date: "2025-09-21",
      status: "Refunded",
      method: "Stripe",
    },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case "success":
        return <Badge bg="success" className="px-3 py-2 rounded-pill">Success</Badge>;
      case "pending":
        return <Badge bg="warning" className="px-3 py-2 rounded-pill">Pending</Badge>;
      case "refunded":
        return <Badge bg="danger" className="px-3 py-2 rounded-pill">Refunded</Badge>;
      default:
        return <Badge bg="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="dashboard-payments">
      <h3 className="fw-bold mb-4">Payment History</h3>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <Card className="p-3 text-center shadow-sm border-0 rounded-4 bg-primary text-white">
            <FaCheckCircle size={28} className="mb-2" />
            <h5 className="mb-1">Total Payments</h5>
            <h3>{ userPaymentOverview?.total_paid_amount }</h3>
          </Card>
        </div>
        <div className="col-md-4">
          <Card className="p-3 text-center shadow-sm border-0 rounded-4 bg-warning text-dark">
            <FaClock size={28} className="mb-2" />
            <h5 className="mb-1">Pending Payments</h5>
            <h3>{ userPaymentOverview?.total_pending_pay }</h3>
          </Card>
        </div>
        <div className="col-md-4">
          <Card className="p-3 text-center shadow-sm border-0 rounded-4 bg-danger text-white">
            <FaTimesCircle size={28} className="mb-2" />
            <h5 className="mb-1">Refunded</h5>
            <h3>{ userPaymentOverview?.total_refund_pay }</h3>
          </Card>
        </div>
      </div>

      {/* Payment Table */}
      <Card className="shadow-sm border-0 rounded-4">
        <Card.Body>
          <h5 className="fw-bold mb-3">Transaction Details</h5>
          <Table responsive hover className="align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Course</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentList?.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.course_name}</td>
                  <td>${item.amount}</td>
                  <td>
                    <FaCreditCard className="me-2 text-primary" />
                    {item.method}
                  </td>
                  <td>{item.payment_date}</td>
                  <td>{getStatusBadge(item.payment_status)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
}
