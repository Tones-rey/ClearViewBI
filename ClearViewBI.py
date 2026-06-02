from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/diensten")
def diensten():
    return render_template("diensten.html")

@app.route("/pakketten")
def pakketten():
    return render_template("pakketten.html")

@app.route("/demo")
def demo():
    return render_template("demo.html")

@app.route("/over")
def over():
    return render_template("over.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

if __name__ == "__main__":
    app.run(debug=True)