import React, { useState } from "react";
import axios from "axios";

function AddNew(props) {
    const baseUrl = "http://localhost:4000";
    const [newInput, setNewInput] = useState({
        name: "",
        price: "",
        unit: "",
        key: ""
    });

    function handleChange(event) {
        const { name, value } = event.target;
        setNewInput((preValue) => ({
            ...preValue,
            [name]: value
        }));
    }

    async function submitInput(event) {
        event.preventDefault(); // Prevent default form submission

        console.log("Working:", newInput, props.id);

        let endpoint = "";
        if (props.id === "me") {
            endpoint = "/admin/me";
        } else if (props.id === "ms") {
            endpoint = "/admin/ms";
        } else if (props.id === "ch") {
            endpoint = "/admin/ch";
        } else {
            console.error("Invalid ID:", props.id);
            return;
        }

        try {
            const res = await axios.post(baseUrl + endpoint, {
                name: newInput.name,
                price: newInput.price,
                unit: newInput.unit,
                key: newInput.key
            });
            console.log("Backend response:", res.data);

            // Reset the form after successful submission
            setNewInput({
                name: "",
                price: "",
                unit: "",
                key: ""
            });
        } catch (error) {
            console.error("Error submitting data:", error);
        }
    }

    return (
        <div>
            <div className="collapse" id={props.id}>
                <div className="card card-body">
                    <form onSubmit={submitInput}>
                        <div className="input-group mb-3 row">
                            <div className="col-sm-6 col-lg-3 col-md-6">
                                <span className="input-group-text">Name</span>
                                <input
                                    type="text"
                                    value={newInput.name}
                                    onChange={handleChange}
                                    name="name"
                                    className="form-control"
                                    aria-label="Username"
                                />
                            </div>
                            <div className="col-sm-6 col-lg-3 col-md-6">
                                <span className="input-group-text">Price</span>
                                <input
                                    type="text"
                                    value={newInput.price}
                                    onChange={handleChange}
                                    name="price"
                                    className="form-control"
                                    aria-label="Server"
                                />
                            </div>
                            <div className="col-sm-6 col-lg-3 col-md-6">
                                <span className="input-group-text">Unit</span>
                                <input
                                    type="text"
                                    value={newInput.unit}
                                    onChange={handleChange}
                                    name="unit"
                                    className="form-control"
                                    aria-label="Server"
                                />
                            </div>
                            <div className="col-sm-6 col-lg-3 col-md-6">
                                <span className="input-group-text">Key</span>
                                <input
                                    type="text"
                                    value={newInput.key}
                                    onChange={handleChange}
                                    name="key"
                                    className="form-control"
                                    aria-label="Server"
                                    placeholder="Input number greater than 120"
                                />
                            </div>
                        </div>
                        <div className="d-flex justify-content-end">
                            <button type="submit" className="btn btn-outline-success text-end">
                                Add
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddNew;