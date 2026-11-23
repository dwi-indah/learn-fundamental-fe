import { useNavigate } from "react-router-dom";
import Header from "../components/Header";


function NotFound() {
    const navigate = useNavigate();
    
    return(
        <>
            <Header />
            <div>
                <h1>404</h1>
                <h2>Not Found</h2>
                <p>Sorry, the page you are looking for doesn't exist.</p>
                <button onClick={() => navigate("/")}>Back to Home</button>
            </div>
        </>
    )
};

export default NotFound;