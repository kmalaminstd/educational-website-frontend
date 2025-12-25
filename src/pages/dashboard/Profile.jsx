import { useContext, useState } from "react";
import { Card, Row, Col, Form, Button, Image } from "react-bootstrap";
import { AuthContext } from "../../contexts/Auth.context";
import toast from "react-hot-toast";
import { useRef } from "react";
import { useEffect } from "react";

export default function DashboardProfile() {
  const {user, uploadProfilePicture, userInfo, getUserInfo} = useContext(AuthContext)
  const [selectedFile, setSelectedFile] = useState(null)
  
  const fetchRef = useRef(false)


  const handleProfileImageChange = async (e) => {
    
    const file = e.target.files[0]

    if(file){
      setSelectedFile(file)
    }
    
    
  };


  // console.log(userInfo);
  

  const handleProfileImageSubmit = async (e) => {

    e.preventDefault()

    if (!selectedFile) {
      toast.error("Please select a photo first!");
      return;
    }

    
    try{
      const formData = new FormData()
      formData.append('profile_picture', selectedFile)

      const result = await uploadProfilePicture(formData)
      // console.log(result);
      

    }catch(err){
      console.log(err);
    }


  }

  // console.log(user)
  
  useEffect(() => {
    if(user.id){
      getUserInfo(user.id)
    }
  },[user.id])

  return (
    <div className="dashboard-profile">
      <h3 className="fw-bold mb-4">My Profile</h3>

      <Card className="p-4 shadow-sm border-0 rounded-4">
        <Row className="align-items-center">
          <Col md={3} className="text-center mb-3 mb-md-0 d-flex flex-column align-items-centre justify-content-center">
            
            {/* 👇 clicking image opens file selector */}
            <label htmlFor="profile_user_img" style={{ cursor: "pointer" }}>
              <Image
                src={userInfo?.profile_image ?? "../images/profile.png"}
                roundedCircle
                className="profile-avatar mb-3 mx-auto"
                width={100}
                height={100}
              />
            </label>

            {/* 👇 handle file change and upload */}
            <form
              encType="multipart/form-data"
              onSubmit={handleProfileImageSubmit}
              className="d-flex flex-column align-items-center"
            >
              <input
                id="profile_user_img"
                type="file"
                accept="image/*"
                hidden
                onChange={handleProfileImageChange}
              />
              <Button type="submit" variant="outline-primary" size="sm" className="mt-2">
                Change Photo
              </Button>
            </form>
          </Col>

          <Col md={9}>
            <Form>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control type="text" defaultValue={userInfo?.name} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" defaultValue={userInfo?.email} disabled />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Phone</Form.Label>
                    <Form.Control type="text" defaultValue={userInfo?.phone_number} />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label>Bio</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      defaultValue={userInfo?.bio}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <div className="text-end mt-4">
                <Button variant="primary">Save Changes</Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Card>
    </div>
  );
}
