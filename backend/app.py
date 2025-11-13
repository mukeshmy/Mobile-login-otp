# backend/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

# --- Database setup ---
conn = sqlite3.connect("db.sqlite3", check_same_thread=False)
cursor = conn.cursor()
cursor.execute('''CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mobile TEXT,
    pan TEXT,
    aadhaar TEXT
)''')
conn.commit()



@app.route("/api/send_otp", methods=["POST"])
def send_otp():
    data = request.get_json()
    mobile = data.get("mobile")
    # We assume OTP is 1234
    return jsonify({"message": f"OTP sent to {mobile} (use 1234)"})

@app.route("/api/verify_otp", methods=["POST"])
def verify_otp():
    data = request.get_json()
    otp = data.get("otp")
    if otp == "1234":
        return jsonify({"success": True, "message": "OTP verified"})
    else:
        return jsonify({"success": False, "message": "Invalid OTP"}), 400

@app.route("/api/submit_details", methods=["POST"])
def submit_details():
    data = request.get_json()
    mobile = data.get("mobile")
    pan = data.get("pan")
    aadhaar = data.get("aadhaar")

    cursor.execute("INSERT INTO users (mobile, pan, aadhaar) VALUES (?, ?, ?)", (mobile, pan, aadhaar))
    conn.commit()

    return jsonify({"message": "Details saved successfully"})

@app.route("/api/products", methods=["GET"])
def get_products():
    products = [
        {"id": 1, "name": "Personal Loan", "interest_rate": "11%"},
        {"id": 2, "name": "Home Loan", "interest_rate": "8%"}
    ]
    return jsonify(products)

@app.route("/api/products", methods=["POST"])
def calculate_total_amount():
    data = request.get_json()
    product_id = data.get("product_id")
    entered_amount = data.get("entered_amount", 100000)  # Default amount set to 100,000

    products = {
        1: {"name": "Personal Loan", "interest_rate": 11},
        2: {"name": "Home Loan", "interest_rate": 8}
    }

    product = products.get(product_id)
    if not product:
        return jsonify({"error": "Invalid product ID"}), 400

    interest_rate = product["interest_rate"] / 100
    total_amount = entered_amount * (1 + interest_rate)  # Simplified calculation

    return jsonify({
        "product_name": product["name"],
        "entered_amount": entered_amount,
        "total_amount_with_interest": round(total_amount, 2)  # Rounded to 2 decimal places
    })

@app.route("/api/show_details", methods=["GET"])
def show_details():
    cursor.execute("SELECT mobile, pan, aadhaar FROM users")
    users = cursor.fetchall()
    user_list = [
        {"mobile": user[0], "pan": user[1], "aadhaar": user[2]} for user in users
    ]
    return jsonify(user_list)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
