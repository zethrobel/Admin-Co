import React, { useState,useEffect } from "react";
import axios from "axios";


function Items(props){ 

 const baseUrl = "http://localhost:4000";


const [name, setName] = useState(props.name)
const [price, setPrice] = useState(props.price)
const [isStockOut, setStockOut]= useState(false)

const stockOut= "Stock Out"      //Toggled outPuts 
const stockIn= "Stock In"
function nameHandler(event){      //handle  change in the Name portion
    setName(event.target.value)
     }
function priceHandler(event){     // handle change in the price portion
    setPrice(event.target.value)
}


 async function submitEdit(e) { 
        e.preventDefault();
        
        try {
            const response = await axios.post(baseUrl + "/admin/update", {
                name: name,
                price: price,
                unique:props.unique
            });

            console.log("Response from backend:", response.data);
            alert("Updated Successfully")
        } catch (error) {
            console.error("There was an error sending data to the backend:", error);
        }

        console.log("new Name: " + name);
        console.log("new Price: " + price);
    }

async function stockButtonHandler() {
    const newStockStatus = isStockOut; // Toggle the stock status locally
    try {
        const stockRes = await axios.post(baseUrl + "/admin/stock", {
            stockAvailable: newStockStatus, // Send the new status
            identifier: props.unique,
        });
        console.log("Backend response: ", stockRes.data);

        // Update the state only after the API call is successful
        setStockOut(!newStockStatus);
    } catch (error) {
        console.error("Error stocking out", error);
    }
}
 
 
 console.log("Nassa Admin: ",props.unique)
// console.log("Supply Admin: ",props.supply)
// console.log("equip admin: ",props.equip)
return(
    <div>
       
     
        <div className="row  align bg-body-tertiary body-margins ">
            
            <div className="text-align col-lg-4 col-md-6 col">{props.name}</div>
            <button type="submit" className="btn btn-outline-success col-lg-4 col-md-6 col" data-bs-toggle="collapse" data-bs-target={"#"+props.unique} aria-expanded="false" aria-controls="collapseExample">Update </button>
            <button type="submit" className="btn btn-outline-success col-lg-4 col-md-6 col" onClick={stockButtonHandler}>{isStockOut?stockIn:stockOut}</button>
            
        </div>

        <div className="collapse" id={props.unique}>
            <div className="card card-body">
               <form onSubmit={submitEdit} >
                
              <div className="input-group mb-3 ">
                 <input type="text" className="form-control" value={name} onChange={nameHandler} aria-label="Username" />
                 <span className="input-group-text">@</span>
                 <input type="text" className="form-control" value={price} onChange={priceHandler} aria-label="Server" />
                 <input type="hidden" value={props.unique} />
              </div>
                 <div className="d-flex justify-content-end">
                    <button type="submit"  className="btn btn-outline-success text-end"> Edit</button>
                 </div>
               
               </form>
            </div>
        </div>

    </div>
   
)
}

export default Items