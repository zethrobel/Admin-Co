import React, {useEffect, useState, useRef} from "react";
import Items from "./Items";

import axios from "axios";

function Body() {
    const baseUrl = "http://localhost:4000";
    const [nassa, setNassa] = useState([]);
    const [supply, setSupply] = useState([]);
    const [equip, setEquip] = useState([]);
    const [inputValue, setInputValue] = useState({phone: "", TIN: ""})
    
    //Responsible for importing the quantity, name and price from Items.jsx
    const [addedItems, setAddedItems] = useState([]);
    const [itemsRevValue, setItemsRevValue] = useState([]);
    const [total, setTotal] = useState(0) // initial total
    const handleAddItem = (name, price, quantity) => {

        const newItem = {
            name,
            price,
            quantity
        }; //
        const newTotal = total + (price * quantity); // Calculate new total directly here

        setAddedItems(prevItems => [
            ...prevItems,
            newItem
        ]);

        setTotal(newTotal); // Update the total immediately

    };


    // Log added items whenever they change
    useEffect(() => {
        //console.log("Added items:", addedItems);
        addedItems.map(items => {
            console.log("Item: " + items.name)
            console.log("Price: " + items.price + " birr")
            console.log("Quantity: " + items.quantity)
        })

        // This will reset the array to empty array [] if the length of the array is
        // greater than 0, which means if length is 1 it will get cleared

        if (addedItems.length > 0) {
            setItemsRevValue(prev => [
                ...prev,
                ...addedItems
            ]); // Append added items to the review value

            setAddedItems([]);
        }

    }, [addedItems]);

    //Input handler
    function inputHandler(event) {
        let newValue = event.target.value
        let inputName = event.target.name

        setInputValue(preValue => {
            return {
                ...preValue,
                [inputName]: newValue
            }
        })

    }

    // Fetching data from the database
    useEffect(() => {
        //Medical equipment
        const fetchEquip = async () => {
            try {
                const equipRes = await axios.get(baseUrl + "/equipments");
                setEquip(equipRes.data);
                console.log("Fetched equipments:", equipRes.data); // Log the fetched data
            } catch (error) {
                console.error(error);
            }
        };
        fetchEquip();

        //Medical supplies

        const fetchSupply = async () => {
            try {
                const supplyRes = await axios.get(baseUrl + "/supply");
                setSupply(supplyRes.data)
                console.log("Fetched Supplies:", supplyRes.data); // Log the fetched data
            } catch (error) {
                console.error(error);
            }

        }
        fetchSupply()

        //Nassa Chemicals

        const fetchNassa = async () => {
            try {
                const nassaRes = await axios.get(baseUrl + "/nassa");
                setNassa(nassaRes.data)
                console.log("Fetched Chemicals:", nassaRes.data); // Log the fetched data
            } catch (error) {
                console.error(error);
            }
        }
        fetchNassa()

    }, []);

   const orderHandler = async () => {
    try {
        const orderData = {
            phone: inputValue.phone,
            TIN: inputValue.TIN,
            items: itemsRevValue,
            eachTotal:itemsRevValue.map(items=>(items.price*items.quantity)),
            Total: total
        };
        
        const reviewRes = await axios.post(baseUrl + "/review", orderData);
        alert("Successfully Sent, Thank you for making Hamernassa your #1 choice ")
        console.log(reviewRes.data);
    } catch (error) {
        console.error(error);
        alert("Try again")
    }
};

   return (
    <div>

       {
            equip.map((equipment) => (
                <Items
                    key={equipment.key}
                    unique={equipment.key} //send a unique number to the Items
                    name={equipment.name}
                    price={equipment.price}
                    unit={equipment.unit}
                    onAddItem={handleAddItem}
                   
                    />
            ))
        }

        {
            supply.map((supplies) => (
                <Items
                    key={supplies.key}
                    unique={supplies.key} //send a unique number to the Items
                    name={supplies.name}
                    price={supplies.price}
                    unit={supplies.unit}
                    onAddItem={handleAddItem}
                  
                    />

            ))
        }

         {
            nassa.map((chemicals) => (
                <Items
                   
                    key={chemicals.key}
                    unique={chemicals.key}  //send a unique number to the Items
                    name={chemicals.name}
                    price={chemicals.price}
                    unit={chemicals.unit}
                    onAddItem={handleAddItem}
                  
                    />
                    
            ))
            
        }

       
    </div>
);
}

export default Body;
