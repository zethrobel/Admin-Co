import React, {useState} from "react";
import AddNew from "./AddNew";
function Header() {

const [newInput,setNewInput]=useState([])
 
function addNew(newInputedValue,collId){
    // setNewInput(newInputedValue)
    
   // console.log("working", newInputedValue, collId)
}

    return (

        <div>

            <nav className="navbar bg-success navbar-shadow  ">
                <div className="container-fluid ">
                    <a className="navbar-brand brand-color " href="#">
                        <img
                            src="images/logo.jpg"
                            alt="Logo"
                            width="40"
                            height="40"
                            className="d-inline-block align-text-top logo-padding "/>
                        HPP Admin
                    </a>

                
                 
                <div className="dropdown d-flex justify-content-end">
                    <button className="btn btn-success dropdown-toggle text-end" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                     Add New 
                    </button>
                         <ul className="dropdown-menu">
                             <li><a className="dropdown-item" type="submit"   data-bs-toggle="collapse" data-bs-target="#me" aria-expanded="false" aria-controls="collapseExample">Medical equipment </a></li>
                             <li><a className="dropdown-item" type="submit"   data-bs-toggle="collapse" data-bs-target="#ms" aria-expanded="false" aria-controls="collapseExample">Medical supplies </a></li>
                             <li><a className="dropdown-item" type="submit"   data-bs-toggle="collapse" data-bs-target="#ch" aria-expanded="false" aria-controls="collapseExample">Chemicals</a></li>
                        </ul>
                </div>

                </div>
            </nav>

          
         <AddNew 
            id="me"
            // onAdd={addNew}
         />

         <AddNew 
            id="ms"
            //  onAdd={addNew}
         />

         <AddNew
            id="ch" 
            //  onAdd={addNew}
         />

        
        </div>
    )
}

export default Header