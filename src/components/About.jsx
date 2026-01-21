import { Link , useLocation } from "react-router-dom"
import "../components/styles.css"

function About() {
     const location = useLocation();
    return (
        <>
            <div className="head">
                <Link to="/">Main</Link>
                <Link to="/home">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <br></br>
                <h1>This is the about page</h1>
            </div>
             <p>Welcome ---{location.state?.course}</p>
        </>
    )
}

export default About