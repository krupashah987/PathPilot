from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/career-assessment")
def career_assessment():
    return render_template("career_assessment.html")


@app.route("/quiz")
def quiz():
    return render_template("quiz.html")

@app.route("/analyzing")
def analyzing():
    return render_template("analyzing.html")


@app.route("/result")
def result():
    return render_template("result.html")

@app.route("/roadmap")
def roadmap():
    return render_template("roadmap.html")

@app.route("/mentor")
def mentor():
    return render_template("mentor.html")

@app.route("/profile")
def profile():
    return render_template("profile.html")


if __name__ == "__main__":
    app.run(debug=True)