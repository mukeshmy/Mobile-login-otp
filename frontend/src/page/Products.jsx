import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [enteredAmount, setEnteredAmount] = useState(0);
    const [calculatedAmount, setCalculatedAmount] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:5000/api/products").then((res) => {
            setProducts(res.data);
        });
    }, []);

    const calculateAmount = async (productId) => {
        try {
            const res = await axios.post("http://localhost:5000/api/products", {
                product_id: productId,
                entered_amount: enteredAmount,
            });
            setCalculatedAmount(res.data.total_amount_with_interest);
        } catch (error) {
            alert("Error calculating amount. Please try again.");
        }
    };

    return (
        <div style={styles.container}>
            <h2>Available Loan Products</h2>
            <input
                type="number"
                placeholder="Enter Amount"
                value={enteredAmount}
                onChange={(e) => setEnteredAmount(Number(e.target.value))}
                style={styles.input}
            />
            <div style={styles.cardContainer}>
                {products.map((p) => (
                    <div key={p.id} style={styles.card}>
                        <h3>{p.name}</h3>
                        <p>Interest Rate: {p.interest_rate}</p>
                        <button style={styles.button} onClick={() => calculateAmount(p.id)}>
                            Calculate Total Amount
                        </button>
                    </div>
                ))}
            </div>
            {calculatedAmount && (
                <div style={styles.result}>
                    <h3>Total Amount with Interest: ₹{calculatedAmount}</h3>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        textAlign: "center",
        marginTop: "50px",
    },
    input: {
        marginBottom: "20px",
        padding: "10px",
        fontSize: "16px",
        borderRadius: "8px",
        border: "1px solid gray",
    },
    cardContainer: {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginTop: "20px",
    },
    card: {
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        width: "150px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    },
    button: {
        marginTop: "10px",
        padding: "10px 20px",
        borderRadius: "8px",
        backgroundColor: "#007BFF",
        color: "white",
        border: "none",
        cursor: "pointer",
    },
    result: {
        marginTop: "30px",
        fontSize: "18px",
        fontWeight: "bold",
    },
};

export default Products;
