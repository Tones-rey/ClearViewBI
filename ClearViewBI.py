from flask import Flask, render_template, request
import smtplib
import os
from email.message import EmailMessage

app = Flask(__name__)

def stuur_contact_mail(naam, email, bedrijf, bericht):

    afzender = os.environ.get("MAIL_USERNAME")
    wachtwoord = os.environ.get("MAIL_PASSWORD")
    ontvanger = os.environ.get("MAIL_RECEIVER")

    print("MAIL_USERNAME:", afzender)
    print("MAIL_PASSWORD aanwezig:", bool(wachtwoord))
    print("MAIL_RECEIVER:", ontvanger)

    if not afzender or not wachtwoord or not ontvanger:
        raise ValueError("MAIL_USERNAME, MAIL_PASSWORD of MAIL_RECEIVER ontbreekt.")

    msg = EmailMessage()

    msg["Subject"] = "Nieuw contactbericht via ClearView BI"
    msg["From"] = afzender
    msg["To"] = ontvanger

    msg.set_content(f"""
Nieuw contactbericht via de ClearView BI website:

Naam: {naam}
Email: {email}
Bedrijf: {bedrijf}

Bericht:
{bericht}
""")

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as smtp:
        smtp.login(afzender, wachtwoord)
        smtp.send_message(msg)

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

@app.route("/organizational-support")
def organizational_support():
    return render_template("organizational_support.html")

@app.route("/contact", methods=["GET", "POST"])
def contact():


    melding = None

    if request.method == "POST":

        naam = request.form["naam"]
        email = request.form["email"]
        bedrijf = request.form["bedrijf"]
        bericht = request.form["bericht"]

        stuur_contact_mail(naam, email, bedrijf, bericht)

        print("Nieuw contactbericht:")
        print("Naam:", naam)
        print("Email:", email)
        print("Bedrijf:", bedrijf)
        print("Bericht:", bericht)

        melding = "Bedankt voor uw bericht. Wij nemen zo spoedig mogelijk contact met u op."

    return render_template("contact.html", melding=melding)

if __name__ == "__main__":
    app.run(debug=True)