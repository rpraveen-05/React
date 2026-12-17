import { Link } from "react-router-dom";

function Error(){
    return(
        <>
            <h1>404 Error not found pls Entery right sentaines</h1>
            
            <a className="btn btn-primary" href="/">Home</a>

            <Link  className="btn btn-danger" to="/">Home</Link>
            <Link  className="btn btn-danger" to="/login">Home</Link>

        </>
    );
}

export default Error;