from flask import Flask, render_template, request, jsonify
from travel_ai import generate_trip

app = Flask(__name__)


# Home Page
@app.route("/")
def home():
    return render_template("index.html")


# Generate Travel Plan
@app.route("/generate", methods=["POST"])
def generate():

    # Get data sent from JavaScript
    data = request.get_json()

    destination = data.get("destination", "").strip()
    days = int(data.get("days", 1))
    budget = int(data.get("budget", 0))

    # Generate the travel plan
    trip = generate_trip(destination, days, budget)

    # Return JSON response
    return jsonify(trip)


if __name__ == "__main__":
    app.run(debug=True)