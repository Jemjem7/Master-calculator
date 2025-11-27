from flask import Flask, render_template, request

app = Flask(__name__)

def calculate_change(amount_given, price):
    return amount_given - price

def breakdown_change(change):
    denominations = [1000, 500, 200, 100, 50, 20, 10, 5, 1]
    breakdown = {}

    for d in denominations:
        count = change // d
        if count > 0:
            breakdown[d] = count
            change -= d * count

    return breakdown

@app.route("/", methods=["GET", "POST"])
def index():
    change = None
    breakdown = None
    detailed = None
    error = None

    if request.method == "POST":
        try:
            amount_given = int(request.form.get("amount_given"))
            price = int(request.form.get("price"))

            if amount_given < price:
                error = "Insufficient amount. Customer needs more money."
            else:
                change = calculate_change(amount_given, price)
                breakdown = breakdown_change(change)

                detailed_list = []
                for d, count in breakdown.items():
                    detailed_list.extend([str(d)] * count)
                detailed = " + ".join(detailed_list)

        except ValueError:
            error = "Please enter valid numbers."

    return render_template("index.html", change=change, breakdown=breakdown, detailed=detailed, error=error)

if __name__ == "__main__":
    app.run(debug=True)
