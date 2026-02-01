const quizApp = [
  {
    "question": "Who is the main protagonist of Bleach?",
    "options": ["Ichigo Kurosaki", "Rukia Kuchiki", "Uryuu Ishida", "Renji Abarai"],
    "answer": "Ichigo Kurosaki"
  },
  {
    "question": "What is the name of Ichigo's sword?",
    "options": ["Zangetsu", "Senbonzakura", "Zabimaru", "Hyōrinmaru"],
    "answer": "Zangetsu"
  },
  {
    "question": "Who gives Ichigo his Soul Reaper powers?",
    "options": ["Orihime Inoue", "Rukia Kuchiki", "Yoruichi Shihōin", "Kisuke Urahara"],
    "answer": "Rukia Kuchiki"
  },
  {
    "question": "What color is Ichigo's hair?",
    "options": ["Black", "Orange", "Brown", "White"],
    "answer": "Orange"
  },
]

var totalHTML = '';
quizApp.forEach((quiz) => {
    let html = `
        <div class = "js-question">${quiz.question}</div>
        <div class = "js-options">
            <button value = "${quiz.options}"><button>
        </div>
    `
    totalHTML += html;
})

document.querySelector('.js-container').innerHTML = totalHTML;