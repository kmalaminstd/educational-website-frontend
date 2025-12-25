import { Container } from "react-bootstrap";

export default function HomeFooter(){
    return(
            <footer className="bg-dark text-white text-center py-4 mt-auto">
                <Container>
                <p>&copy; 2025 EduLearn. All rights reserved.</p>
                <div>
                    <a href="#" className="text-white mx-2">Facebook</a>
                    <a href="#" className="text-white mx-2">Twitter</a>
                    <a href="#" className="text-white mx-2">LinkedIn</a>
                </div>
                </Container>
            </footer>
    )
}