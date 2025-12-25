import { Card, Form, Button } from "react-bootstrap";

export default function DashboardSettings() {
  return (
    <div className="dashboard-settings">
      <h3 className="fw-bold mb-4">Settings</h3>

      <Card className="p-4 shadow-sm border-0 rounded-4 mb-4">
        <h5 className="mb-3">Change Password</h5>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Current Password</Form.Label>
            <Form.Control type="password" placeholder="Enter current password" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>New Password</Form.Label>
            <Form.Control type="password" placeholder="Enter new password" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Confirm New Password</Form.Label>
            <Form.Control type="password" placeholder="Confirm new password" />
          </Form.Group>
          <Button variant="primary">Update Password</Button>
        </Form>
      </Card>

      <Card className="p-4 shadow-sm border-0 rounded-4">
        <h5 className="mb-3">Preferences</h5>
        <Form>
          <Form.Check
            type="switch"
            id="notifications"
            label="Enable Email Notifications"
            defaultChecked
          />
          <Form.Check
            type="switch"
            id="darkMode"
            label="Enable Dark Mode"
          />
          <div className="text-end mt-3">
            <Button variant="success">Save Preferences</Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
