import { useState } from "react";

function Login(){


    const [pwd1,setpwd1]=useState();
    const [pwd2,setpwd2]=useState();
    const [same,setsame]=useState(true);

    function pwd1change (event){
        setpwd1(event.target.value);
    }

    function pwd2change (event){
        setpwd2(event.target.value);
        
         if(pwd1 == event.target.value)
        {
         setsame(true);  
        }
        else{
           setsame(false);
        }
        
    }



    return(
        <>
                <form style={{margin:"auto",width:"50%"}}>

                <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input type="email" className="form-control" aria-describedby="emailHelp"/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input value={pwd1} onChange={pwd1change} type="password" className="form-control"/>
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input value={pwd2} onChange={pwd2change} type="password" className="form-control"/>
                </div>

                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input"/>
                    <label className="form-check-label">I Agree</label>
                </div>                

                {!same && <p>Password not match</p> }  
                <button type="submit"  className="btn btn-primary">Submit</button>

                           
                
                </form>




        </>

    );
}

export default Login;