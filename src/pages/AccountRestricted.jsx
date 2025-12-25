import { Button } from "react-bootstrap";
import { FaLock, FaBan } from "react-icons/fa";
import "../css/AccountRestricted.css";
import { Navigate } from "react-router-dom";

export default function AccountRestricted({ type }) {
  
  
 console.log(type)
  
  const isBanned = type === "banned";
  

  return (
    <div className="ar-wrapper">
      <div className="ar-card">

        <div className={`ar-icon ${isBanned ? "danger" : "warning"}`}>
          {isBanned ? <FaBan /> : <FaLock />}
        </div>

        <h4>
          {isBanned ? "Account Permanently Banned" : "Account Temporarily Blocked"}
        </h4>

        <p>
          {isBanned
            ? "Your account has been permanently banned due to violation of our platform policies."
            : "Your account has been temporarily blocked due to suspicious activity or policy violations."}
        </p>

        <div className="ar-info-box">
          <p>
            {isBanned
              ? "You no longer have access to courses, dashboard features, or payments."
              : "Access to courses and dashboard features is temporarily restricted."}
          </p>
        </div>

        <div className="ar-actions">
          <Button variant="outline-secondary" disabled>
            Dashboard Access Disabled
          </Button>

          {!isBanned && (
            <Button variant="primary">
              Contact Support
            </Button>
          )}
        </div>

        <small className="ar-footer-text">
          If you believe this is a mistake, please contact support with your registered email.
        </small>

      </div>
    </div>
  );
}
