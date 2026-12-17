import { useState } from "react";


function Counter (){
    const [count,setcount]=useState(0);


    function inc(){
        setcount(precount => precount + 1);
    }

    function dec(){
        setcount(precount => precount - 1);
    }



    return(
            <>

        <h3 className="m-5">{count}</h3>

        <p className="btn btn-danger" onClick={inc}>UP</p>

        <p className="btn btn-primary" onClick={dec}>Down</p>

            
            </>
    );
}

export default Counter;