import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Details = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const mobile = location.state?.mobile;

    const [pan, setPan] = useState("");
    const [aadhaar, setAadhaar] = useState("");

    const submitDetails = async () => {
        if (!pan || !aadhaar) {
            alert("Please fill all fields");
            return;
        }

        try {
            await axios.post("http://localhost:5000/api/submit_details", {
                mobile,
                pan,
                aadhaar,
            });
            alert("Details saved successfully!");
            navigate("/products");
        } catch (error) {
            alert("Error saving details");
        }
    };

    return (
        <div style={styles.container}>
            <h2>Enter Your Details</h2>
            <p>Mobile: {mobile}</p>

            <input
                type="text"
                placeholder="Enter PAN (e.g. ABCDE1234F)"
                value={pan}
                onChange={(e) => setPan(e.target.value)}
                style={styles.input}
            />
            <input
                type="text"
                placeholder="Enter Aadhaar (12 digits)"
                value={aadhaar}
                onChange={(e) => setAadhaar(e.target.value)}
                style={styles.input}
            />
            <button onClick={submitDetails} style={styles.button}>
                Submit
            </button>
        </div>
    );
};

const styles = {
    container: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
        marginTop: "80px",
    },
    input: {
        width: "250px",
        padding: "10px",
        fontSize: "16px",
        borderRadius: "8px",
        border: "1px solid gray",
    },
    button: {
        padding: "10px 20px",
        borderRadius: "8px",
        backgroundColor: "#28A745",
        color: "white",
        border: "none",
        cursor: "pointer",
    },
};

export default Details;
