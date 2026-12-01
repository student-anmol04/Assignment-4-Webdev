// 1. Quiz Questions Array (Minimum 5 questions stored as objects)
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "What method is used to remove extra whitespace from both ends of a string?",
    answer: "trim()"
  },
  {
    question: "Which symbol is used for strict equality comparison in JavaScript?",
    answer: "==="
  },
  {
    question: "What built-in browser function displays a dialog box with an input field?",
    answer: "prompt()"
  }
];

// 2. Function to Run the Quiz
function runQuiz() {
  // 3. Score Initialization
  let score = 0;

  // 4. Loop Through Questions
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Prompt for User Input
    const userAnswer = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);

    // Handle case where user clicks "Cancel"
    if (userAnswer === null) {
      alert("Quiz cancelled!");
      return;
    }

    // 6. Normalize the Input
    const normalizedInput = userAnswer.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // 7. Check the Answer & 8. Provide Immediate Feedback
    if (normalizedInput === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // 9. Display the Final Score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// 10. Start the Quiz
runQuiz();