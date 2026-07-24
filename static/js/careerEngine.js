/* ===========================================================
   PATHPILOT AI CAREER ENGINE
   PART 1 - Career Database & Scoring
=========================================================== */

const careerProfiles = {

    "Software Engineer":{
        score:0,
        description:"Designs and develops software applications.",
        salary:"₹6-25 LPA",
        scope:"Excellent",
        skills:["Programming","Problem Solving","DSA","Teamwork"]
    },

    "Data Scientist":{
        score:0,
        description:"Finds insights from data using AI and analytics.",
        salary:"₹8-30 LPA",
        scope:"Excellent",
        skills:["Python","Statistics","Machine Learning","SQL"]
    },

    "AI Engineer":{
        score:0,
        description:"Builds Artificial Intelligence solutions.",
        salary:"₹10-35 LPA",
        scope:"Excellent",
        skills:["Python","Deep Learning","ML","Maths"]
    },

    "Cyber Security Analyst":{
        score:0,
        description:"Protects systems from cyber attacks.",
        salary:"₹6-20 LPA",
        scope:"Excellent",
        skills:["Networking","Linux","Security","Problem Solving"]
    },

    "Cloud Engineer":{
        score:0,
        description:"Manages cloud infrastructure.",
        salary:"₹8-28 LPA",
        scope:"Excellent",
        skills:["AWS","Azure","Linux","Networking"]
    },

    "Full Stack Developer":{
        score:0,
        description:"Develops frontend and backend applications.",
        salary:"₹6-22 LPA",
        scope:"Excellent",
        skills:["HTML","CSS","JavaScript","Python"]
    },

    "UI/UX Designer":{
        score:0,
        description:"Designs beautiful and user-friendly interfaces.",
        salary:"₹5-18 LPA",
        scope:"Very Good",
        skills:["Figma","Creativity","Design Thinking","Research"]
    },

    "Graphic Designer":{
        score:0,
        description:"Creates visual content and branding.",
        salary:"₹4-15 LPA",
        scope:"Good",
        skills:["Photoshop","Illustrator","Creativity"]
    },

    "Doctor":{
        score:0,
        description:"Treats patients and improves healthcare.",
        salary:"₹8-50 LPA",
        scope:"Excellent",
        skills:["Biology","Patience","Communication"]
    },

    "Pharmacist":{
        score:0,
        description:"Works with medicines and healthcare.",
        salary:"₹4-12 LPA",
        scope:"Very Good",
        skills:["Chemistry","Accuracy","Healthcare"]
    },

    "Research Scientist":{
        score:0,
        description:"Performs scientific research and innovation.",
        salary:"₹7-20 LPA",
        scope:"Excellent",
        skills:["Research","Critical Thinking","Analysis"]
    },

    "Biotechnologist":{
        score:0,
        description:"Uses biology for technological innovation.",
        salary:"₹5-15 LPA",
        scope:"Very Good",
        skills:["Biology","Research","Lab Skills"]
    },

    "Environmental Scientist":{
        score:0,
        description:"Studies environmental problems and solutions.",
        salary:"₹5-12 LPA",
        scope:"Growing",
        skills:["Research","Environment","Analysis"]
    },

    "Chartered Accountant":{
        score:0,
        description:"Handles auditing, taxation and finance.",
        salary:"₹8-30 LPA",
        scope:"Excellent",
        skills:["Accounting","Taxation","Analysis"]
    },

    "Financial Analyst":{
        score:0,
        description:"Analyzes financial markets and investments.",
        salary:"₹6-20 LPA",
        scope:"Excellent",
        skills:["Finance","Excel","Analytics"]
    },

    "Investment Banker":{
        score:0,
        description:"Helps companies raise capital.",
        salary:"₹12-40 LPA",
        scope:"Excellent",
        skills:["Finance","Negotiation","Communication"]
    },

    "Business Consultant":{
        score:0,
        description:"Improves business performance.",
        salary:"₹8-25 LPA",
        scope:"Excellent",
        skills:["Strategy","Communication","Problem Solving"]
    },

    "Entrepreneur":{
        score:0,
        description:"Starts and grows businesses.",
        salary:"Unlimited",
        scope:"Excellent",
        skills:["Leadership","Risk Taking","Innovation"]
    }

};

/* ---------- Helper ---------- */

function addScore(careers,points){

    careers.forEach(career=>{

        if(careerProfiles[career]){

            careerProfiles[career].score += points;

        }

    });

}

/* ===========================================================
   PART 2 - Intelligent Scoring
=========================================================== */

function calculateCareer(answers){

    // Reset scores

    Object.keys(careerProfiles).forEach(career=>{

        careerProfiles[career].score = 0;

    });

    /* -----------------------------
       STREAM
    ------------------------------*/

    switch(answers[1]){

        case "Science":

            addScore([
                "Doctor",
                "Research Scientist",
                "Biotechnologist",
                "Environmental Scientist",
                "AI Engineer",
                "Software Engineer",
                "Data Scientist",
                "Cyber Security Analyst",
                "Cloud Engineer"
            ],12);

            break;

        case "Commerce":

            addScore([
                "Chartered Accountant",
                "Financial Analyst",
                "Investment Banker",
                "Business Consultant",
                "Entrepreneur"
            ],12);

            break;

        case "Arts / Humanities":

            addScore([
                "UI/UX Designer",
                "Graphic Designer"
            ],12);

            break;

        default:

            addScore([
                "Software Engineer",
                "UI/UX Designer",
                "Entrepreneur"
            ],5);

    }

    /* -----------------------------
       INTERESTS
    ------------------------------*/

    switch(answers[2]){

        case "Solving Problems":

            addScore([
                "Software Engineer",
                "Data Scientist",
                "AI Engineer",
                "Cyber Security Analyst",
                "Research Scientist",
                "Cloud Engineer"
            ],10);

            break;

        case "Helping People":

            addScore([
                "Doctor",
                "Pharmacist",
                "Business Consultant"
            ],10);

            break;

        case "Creating Things":

            addScore([
                "Graphic Designer",
                "UI/UX Designer",
                "Software Engineer"
            ],10);

            break;

        case "Leading & Managing":

            addScore([
                "Entrepreneur",
                "Business Consultant",
                "Investment Banker"
            ],10);

            break;

    }

    /* -----------------------------
       WORK ENVIRONMENT
    ------------------------------*/

    switch(answers[3]){

        case "Remote":

            addScore([
                "Software Engineer",
                "Data Scientist",
                "UI/UX Designer",
                "Graphic Designer",
                "Cloud Engineer"
            ],6);

            break;

        case "Office":

            addScore([
                "Financial Analyst",
                "Business Consultant",
                "Chartered Accountant"
            ],6);

            break;

        case "Travel":

            addScore([
                "Environmental Scientist",
                "Business Consultant"
            ],6);

            break;

    }

    /* -----------------------------
    CAREER GOAL
    ------------------------------*/

    switch(answers[4]){

        case "High Salary":

            addScore([
                "AI Engineer",
                "Investment Banker",
                "Doctor",
                "Data Scientist"
            ],8);

            break;

        case "Job Satisfaction":

            addScore([
                "Doctor",
                "Research Scientist",
                "Environmental Scientist"
            ],8);

            break;

        case "Making an Impact":

            addScore([
                "Doctor",
                "Entrepreneur",
                "Research Scientist"
            ],8);

            break;

    }

        /* -----------------------------
       WORKING WITH PEOPLE
    ------------------------------*/

    switch(answers[5]){

        case "Love It":

            addScore([
                "Doctor",
                "Business Consultant",
                "Entrepreneur",
                "Investment Banker"
            ],6);

            break;

        case "Rarely":

            addScore([
                "Software Engineer",
                "AI Engineer",
                "Data Scientist",
                "Research Scientist"
            ],6);

            break;

    }

    /* -----------------------------
       TASK TYPE
    ------------------------------*/

    switch(answers[6]){

        case "Creative":

            addScore([
                "Graphic Designer",
                "UI/UX Designer"
            ],8);

            break;

        case "Analytical":

            addScore([
                "Data Scientist",
                "Financial Analyst",
                "Research Scientist",
                "AI Engineer"
            ],8);

            break;

        case "Practical":

            addScore([
                "Doctor",
                "Cloud Engineer",
                "Cyber Security Analyst"
            ],8);

            break;

        case "Communication":

            addScore([
                "Business Consultant",
                "Investment Banker",
                "Entrepreneur"
            ],8);

            break;

    }

    /* -----------------------------
       LEARNING STYLE
    ------------------------------*/

    switch(answers[7]){

        case "Hands-on Practice":

            addScore([
                "Software Engineer",
                "Doctor",
                "Cloud Engineer"
            ],5);

            break;

        case "Reading":

            addScore([
                "Research Scientist",
                "Chartered Accountant"
            ],5);

            break;

        case "Videos":

            addScore([
                "Graphic Designer",
                "UI/UX Designer"
            ],5);

            break;

    }

    /* -----------------------------
       PERSONALITY
    ------------------------------*/

    switch(answers[8]){

        case "Creative":

            addScore([
                "Graphic Designer",
                "UI/UX Designer"
            ],8);

            break;

        case "Logical":

            addScore([
                "Software Engineer",
                "AI Engineer",
                "Data Scientist"
            ],8);

            break;

        case "Organized":

            addScore([
                "Chartered Accountant",
                "Financial Analyst"
            ],8);

            break;

        case "Curious":

            addScore([
                "Research Scientist",
                "Environmental Scientist"
            ],8);

            break;

    }

    /* -----------------------------
       RISK TAKING
    ------------------------------*/

    switch(answers[9]){

        case "Yes":

            addScore([
                "Entrepreneur",
                "Investment Banker"
            ],8);

            break;

        case "No":

            addScore([
                "Doctor",
                "Chartered Accountant"
            ],6);

            break;

    }

    /* -----------------------------
       FINAL RESULT
    ------------------------------*/

    const sorted = Object.entries(careerProfiles)
    .sort((a,b)=>b[1].score-a[1].score);

    const bestCareer = sorted[0][0];

    const bestScore = sorted[0][1].score;

    return{

        career:bestCareer,

        match:Math.min(98,70+bestScore),

        scores:Object.fromEntries(

            sorted.map(item=>[item[0],item[1].score])

        ),

        description:careerProfiles[bestCareer].description,

        salary:careerProfiles[bestCareer].salary,

        scope:careerProfiles[bestCareer].scope,

        skills:careerProfiles[bestCareer].skills

    };

}
