# Prompt Quizzer – Web Dev I Lab Assignment 4

A simple browser-console JavaScript quiz game built with arrays, loops, conditionals, and functions, using `prompt()` for user input and `alert()` for immediate feedback without requiring HTML or DOM manipulation[cite: 1].

## Assignment Overview

**Prompt Quizzer** iterates through a predefined array of question-and-answer objects, collects responses via browser `prompt()` dialogs, normalizes input with `.toLowerCase()` and `.trim()` for case-insensitive and whitespace-tolerant matching, tracks the user's score, and displays immediate feedback and the final score using `alert()`[cite: 1].

### Key Features & Requirements Implemented
* **Question Bank (`quizQuestions`):** Stores at least five question-and-answer objects inside a structured array[cite: 1].
* **Modular Quiz Logic (`runQuiz()`):** Encapsulates score initialization, looping, input validation, feedback, and final score reporting inside a reusable function[cite: 1].
* **Input Normalization:** Processes answers using `.toLowerCase()` and `.trim()` so differences in capitalization or surrounding spaces do not unfairly penalize valid responses[cite: 1].
* **Immediate Feedback & Score Tracking:** Uses a `for` loop and `if-else` conditions to increment `score` on correct answers, show instant `alert()` feedback after every question, and display the final score out of the total number of questions at the end[cite: 1].

## How to Run in the Browser Console

1. Open any webpage in your web browser (such as Google Chrome, Microsoft Edge, or Mozilla Firefox).
2. Open the **Developer Console**:
   * **Windows / Linux:** Press `F12` or `Ctrl + Shift + J`, then select the **Console** tab.
   * **macOS:** Press `Cmd + Option + J` (or `F12`), then select the **Console** tab.
3. Open `quiz.js`, copy all of its code, paste it into the Console prompt, and press **Enter**[cite: 1].
4. Answer each `prompt()` dialog box and click **OK** (or press **Enter**) to see the `alert()` feedback after every question[cite: 1].
5. Once all questions are answered, view your final score in the closing `alert()` popup[cite: 1].
6. To replay the quiz in the same console session, type `runQuiz()` and press **Enter**.

## Repository Contents
* `quiz.js` – JavaScript implementation of Prompt Quizzer[cite: 1].
* `README.md` – Project overview and browser execution guide[cite: 1].