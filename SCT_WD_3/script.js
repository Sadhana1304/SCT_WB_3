const quiz = [

{
question:"What does HTML stand for?",
answers:["Hyper Text Markup Language","Home Tool Markup Language","Hyperlinks Text Language","High Text Markup"],
correct:0
},

{
question:"Which language is used for styling webpages?",
answers:["HTML","Java","CSS","Python"],
correct:2
},

{
question:"Which language makes webpages interactive?",
answers:["CSS","HTML","JavaScript","C"],
correct:2
}

];

let current = 0;
let score = 0;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion(){

    question.innerHTML = quiz[current].question;
    answers.innerHTML = "";

    quiz[current].answers.forEach((ans,index)=>{

        let btn=document.createElement("button");
        btn.innerHTML=ans;

        btn.onclick=function(){

            if(index==quiz[current].correct){
                score++;
            }

            nextBtn.style.display="block";

            Array.from(answers.children).forEach(b=>b.disabled=true);
        }

        answers.appendChild(btn);

    });

}

nextBtn.onclick=function(){

    current++;

    if(current<quiz.length){

        loadQuestion();
        nextBtn.style.display="none";

    }
    else{

        question.innerHTML="Quiz Completed!";
        answers.innerHTML="";
        nextBtn.style.display="none";

        document.getElementById("score").innerHTML=
        "Your Score: "+score+" / "+quiz.length;

    }

}

nextBtn.style.display="none";
loadQuestion();