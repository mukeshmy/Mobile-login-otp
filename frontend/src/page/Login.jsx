import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState("");
    const [isOtpSent, setIsOtpSent] = useState(false);
    const navigate = useNavigate();

    const sendOtp = async () => {
        if (!mobile || mobile.length !== 10) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        await axios.post("http://localhost:5000/api/send_otp", { mobile });
        setIsOtpSent(true);
        alert("OTP sent successfully (Use 1234)");
    };

    const verifyOtp = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/verify_otp", { otp });
            if (res.data.success) {
                alert("OTP verified successfully!");
                navigate("/details", { state: { mobile } });
            }
        } catch (error) {
            alert("Invalid OTP. Please try again.");
        }
    };

    return (
        <div style={styles.container}>
            <h2>Mobile Login</h2>

            <input
                type="text"
                placeholder="Enter Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                style={styles.input}
            />
            {!isOtpSent ? (
                <button onClick={sendOtp} style={styles.button}>
                    Get OTP
                </button>
            ) : (
                <>
                    <input
                        type="text"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        style={styles.input}
                    />
                    <button onClick={verifyOtp} style={styles.button}>
                        Verify OTP
                    </button>
                </>
            )}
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
        backgroundColor: "#007BFF",
        color: "white",
        border: "none",
        cursor: "pointer",
    },
};

export default Login;
