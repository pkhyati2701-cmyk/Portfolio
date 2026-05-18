from flask import Flask, render_template, request, redirect, url_for, flash
import sqlite3
from datetime import datetime

app = Flask(__name__)
app.secret_key = "omkar_secret_key"


# ===============================
# DATABASE CONNECTION
# ===============================
def get_db_connection():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn


# ===============================
# CREATE TABLE
# ===============================
def create_table():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT,
            message TEXT NOT NULL,
            created_at TEXT
        )
    """)

    conn.commit()
    conn.close()


create_table()


# ===============================
# PROJECT DATA
# ===============================
projects_data = [
    {
        "title": "AI Chatbot",
        "description": "A chatbot built using Python and NLP.",
        "link": "#"
    },
    {
        "title": "Weather App",
        "description": "Real-time weather app using API.",
        "link": "#"
    },
    {
        "title": "Portfolio Website",
        "description": "Personal responsive portfolio using Flask.",
        "link": "#"
    }
]


# ===============================
# HOME PAGE
# ===============================
@app.route("/")
def home():
    return render_template("home.html")


# ===============================
# ABOUT PAGE
# ===============================
@app.route("/about")
def about():
    return render_template("about.html")


# ===============================
# PROJECTS PAGE
# ===============================
@app.route("/projects")
def projects():
    return render_template("projects.html", projects=projects_data)


# ===============================
# SERVICES PAGE
# ===============================
@app.route("/services")
def services():
    return render_template("services.html")


# ===============================
# ACHIEVEMENTS PAGE
# ===============================
@app.route("/achievements")
def achievements():
    return render_template("achievements.html")


# ===============================
# CONTACT PAGE + BACKEND
# ===============================
@app.route("/contact", methods=["GET", "POST"])
def contact():

    if request.method == "POST":

        name = request.form.get("name")
        email = request.form.get("email")
        subject = request.form.get("subject")
        message = request.form.get("message")

        # Save into database
        conn = get_db_connection()

        conn.execute("""
            INSERT INTO contacts
            (name, email, subject, message, created_at)
            VALUES (?, ?, ?, ?, ?)
        """, (
            name,
            email,
            subject,
            message,
            datetime.now().strftime("%d-%m-%Y %H:%M:%S")
        ))

        conn.commit()
        conn.close()

        flash("Message Sent Successfully!", "success")

        return redirect(url_for("contact"))

    return render_template("contact.html")


# ===============================
# ADMIN PANEL
# ===============================
@app.route("/admin")
def admin():

    conn = get_db_connection()

    messages = conn.execute("""
        SELECT * FROM contacts
        ORDER BY id DESC
    """).fetchall()

    conn.close()

    return render_template("admin.html", messages=messages)


# ===============================
# DELETE MESSAGE
# ===============================
@app.route("/delete/<int:id>")
def delete_message(id):

    conn = get_db_connection()

    conn.execute("DELETE FROM contacts WHERE id = ?", (id,))

    conn.commit()
    conn.close()

    flash("Message Deleted!", "danger")

    return redirect(url_for("admin"))


# ===============================
# RUN APP
# ===============================
if __name__ == "__main__":
    import os

    port = int(os.environ.get("PORT", 5000))

    app.run(
        host="0.0.0.0",
        port=port,
        debug=True
    )

    