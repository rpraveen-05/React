import { useState } from "react";


function Counter (){
    const [count,setcount]=useState(0);


    function inc(){
        setcount(precount => precount + 1);
        setcount(precount => precount + 1);
    }

    return(
            <>

        <h3 className="m-5">{count}</h3>

        <p className="btn btn-danger" onClick={inc}>UP</p>

            
            </>
    );
}

export default Counter;