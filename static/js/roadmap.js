const career = localStorage.getItem("bestCareer") || "Software Engineer";

const roadmaps = {

    "Data Scientist":{

        steps:[
            ["Learn Python","Master Python programming and problem solving."],
            ["Learn SQL","Understand databases and data querying."],
            ["Statistics","Build strong statistical knowledge."],
            ["Machine Learning","Learn ML algorithms using Scikit-Learn."],
            ["Projects & Internship","Build projects and gain industry experience."]
        ],

        resources:[
            "Python - freeCodeCamp",
            "SQL - W3Schools",
            "Machine Learning - Andrew Ng",
            "Kaggle Projects"
        ]

    },

    "Software Engineer":{

        steps:[
            ["Programming Basics","Learn C, C++ or Python."],
            ["Data Structures","Master DSA and algorithms."],
            ["Web Development","HTML, CSS, JavaScript and React."],
            ["Projects","Build real-world applications."],
            ["Internship","Apply for internships and placements."]
        ],

        resources:[
            "CodeWithHarry",
            "freeCodeCamp",
            "LeetCode",
            "GitHub Projects"
        ]

    },

    "AI Engineer":{

        steps:[
            ["Python","Learn Python programming."],
            ["Mathematics","Statistics and Linear Algebra."],
            ["Machine Learning","Supervised & Unsupervised Learning."],
            ["Deep Learning","TensorFlow & PyTorch."],
            ["AI Projects","Build AI applications."]
        ],

        resources:[
            "Andrew Ng ML",
            "TensorFlow Docs",
            "Kaggle",
            "HuggingFace"
        ]

    },

    "Doctor":{

        steps:[
            ["Biology","Master Biology concepts."],
            ["NEET","Prepare for entrance examination."],
            ["MBBS","Complete medical degree."],
            ["Internship","Hospital internship."],
            ["Specialization","Choose your medical specialty."]
        ],

        resources:[
            "NCERT Biology",
            "NEET Prep",
            "Medical Journals",
            "Clinical Practice"
        ]

    },

    "Investment Banker":{

        steps:[
            ["Commerce Basics","Accounting and Economics."],
            ["Finance","Corporate finance knowledge."],
            ["Excel","Advanced Excel skills."],
            ["Internship","Investment banking internship."],
            ["Placement","Join an investment bank."]
        ],

        resources:[
            "Corporate Finance Institute",
            "Investopedia",
            "Excel Tutorials",
            "Financial Modeling"
        ]

    },

    "UI/UX Designer":{

        steps:[
            ["Design Principles","Learn UI fundamentals."],
            ["Figma","Master Figma design tool."],
            ["UX Research","Learn user research."],
            ["Portfolio","Create design portfolio."],
            ["Internship","Apply for design internships."]
        ],

        resources:[
            "Figma",
            "Google UX Course",
            "Dribbble",
            "Behance"
        ]

    }

};

const current = roadmaps[career] || roadmaps["Software Engineer"];

document.getElementById("careerTitle").textContent =
career + " Roadmap";

document.getElementById("goalCareer").textContent =
career;

document.getElementById("goalText").textContent =
"Complete every milestone to become a successful " + career + ".";

document.getElementById("aiRecommendation").textContent =
"Based on your assessment, PathPilot recommends focusing on practical learning, building projects, and improving communication skills alongside technical knowledge.";

// Steps

for(let i=0;i<5;i++){

    document.getElementById(`step${i+1}Title`).textContent =
    current.steps[i][0];

    document.getElementById(`step${i+1}Desc`).textContent =
    current.steps[i][1];

}

// Resources

const list=document.getElementById("resourceList");

list.innerHTML="";

current.resources.forEach(item=>{

    const li=document.createElement("li");

    li.innerHTML="📚 " + item;

    list.appendChild(li);

});