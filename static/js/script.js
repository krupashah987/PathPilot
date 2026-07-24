const questions = [
{
    question: "Which stage are you currently in?",
    description: "Select the option that best describes you.",
    options: ["🏫 School Student","📘 Junior College","🎓 College Student","💼 Graduate / Working Professional"]
},
{
    question: "Which stream are you currently studying?",
    description: "Choose your current stream.",
    options: ["Science","Commerce","Arts / Humanities","Other"]
},
{
    question: "What do you enjoy the most?",
    description: "Choose one option.",
    options: ["Solving Problems","Helping People","Creating Things","Leading & Managing"]
},
{
    question: "Which work environment do you prefer?",
    description: "Choose one option.",
    options: ["Office","Remote","Travel","No Preference"]
},
{
    question: "What matters most in your career?",
    description: "Choose one option.",
    options: ["High Salary","Job Satisfaction","Work-Life Balance","Making an Impact"]
},
{
    question: "Do you enjoy working with people?",
    description: "Choose one option.",
    options: ["Love It","Sometimes","Rarely","Not Sure"]
},
{
    question: "Which type of tasks excite you?",
    description: "Choose one option.",
    options: ["Creative","Analytical","Practical","Communication"]
},
{
    question: "How do you like learning?",
    description: "Choose one option.",
    options: ["Videos","Reading","Hands-on Practice","Mentorship"]
},
{
    question: "Which describes you best?",
    description: "Choose one option.",
    options: ["Creative","Logical","Organized","Curious"]
},
{
    question: "Are you comfortable taking risks?",
    description: "Choose one option.",
    options: ["Yes","Sometimes","Rarely","No"]
}
];

let currentQuestion = 0;
let answers = [];

const question = document.getElementById("question");
const description = document.getElementById("questionDesc");
const counter = document.getElementById("questionCount");
const progress = document.getElementById("progressBar");
const nextBtn = document.getElementById("nextBtn");

const labels = document.querySelectorAll(".option-card label");
const radios = document.querySelectorAll(".option-card input");

if(question){

    loadQuestion();

    nextBtn.addEventListener("click",()=>{

        let selected = -1;

        radios.forEach((radio,index)=>{

            if(radio.checked){

                selected = index;

            }

        });

        if(selected === -1){

            alert("Please select an option.");

            return;

        }

        answers[currentQuestion] = questions[currentQuestion].options[selected];

        if(currentQuestion < questions.length-1){

            currentQuestion++;

            loadQuestion();

        }else{

            localStorage.setItem("careerAnswers",JSON.stringify(answers));

            window.location.href="/analyzing";

        }

    });

}

function loadQuestion(){

    const q = questions[currentQuestion];

    question.textContent = q.question;

    description.textContent = q.description;

    counter.textContent = `Question ${currentQuestion+1} of ${questions.length}`;

    labels.forEach((label,index)=>{

        label.textContent = q.options[index];

        radios[index].checked = false;

    });

    progress.style.width = ((currentQuestion+1)/questions.length)*100 + "%";

    nextBtn.textContent =
    currentQuestion === questions.length-1
    ? "Finish Assessment"
    : "Next →";

}