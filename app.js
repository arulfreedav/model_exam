document.addEventListener('DOMContentLoaded', () => {
  // Application State
  let state = {
    studentName: '',
    studentRoll: '',
    currentQuestionIndex: 0,
    userAnswers: [], // 2D array: userAnswers[problemIndex][stepIndex]
    timeRemaining: 10800, // 180 minutes for the exam
    timerInterval: null,
    timeSpent: 0
  };

  // DOM Elements
  const screenWelcome = document.getElementById('screen-welcome');
  const screenExam = document.getElementById('screen-exam');
  const screenResults = document.getElementById('screen-results');
  
  const loginForm = document.getElementById('login-form');
  const studentNameInput = document.getElementById('student-name');
  const studentRollInput = document.getElementById('student-roll');
  
  const displayStudentName = document.getElementById('display-student-name');
  const displayStudentRoll = document.getElementById('display-student-roll');
  const examTimer = document.getElementById('exam-timer');
  const progressGrid = document.getElementById('progress-grid');
  
  const coTag = document.getElementById('co-tag');
  const problemTitle = document.getElementById('problem-title');
  const problemDescription = document.getElementById('problem-description');
  const stepsContainer = document.getElementById('steps-container');
  
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');
  const btnRestart = document.getElementById('btn-restart');
  
  const resultScorePercent = document.getElementById('result-score-percent');
  const resultScoreRaw = document.getElementById('result-score-raw');
  const resultStudentName = document.getElementById('result-student-name');
  const resultStudentRoll = document.getElementById('result-student-roll');
  const statTimeTaken = document.getElementById('stat-time-taken');
  const statCoPassed = document.getElementById('stat-co-passed');
  const statAccuracy = document.getElementById('stat-accuracy');
  
  const coBarsContainer = document.getElementById('co-bars-container');
  const reviewCardsContainer = document.getElementById('review-cards-container');

  // 1. Initial State Setup & Login Flow
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.studentName = studentNameInput.value.trim();
    state.studentRoll = studentRollInput.value.trim();
    
    if (state.studentName && state.studentRoll) {
      initExam();
    }
  });

  function initExam() {
    // Set candidate details
    displayStudentName.textContent = state.studentName;
    displayStudentRoll.textContent = state.studentRoll;
    
    // Switch screens
    screenWelcome.classList.remove('active');
    screenExam.classList.add('active');
    
    // Initialize answers structure: 2D array corresponding to questions and steps
    state.userAnswers = window.questions.map(q => Array(q.steps.length).fill(''));
    
    // Setup question grid tracker
    buildProgressGrid();
    
    // Render first question
    renderQuestion(0);
    
    // Start countdown timer
    startTimer();
  }

  // 2. Timer Control
  function startTimer() {
    state.timeRemaining = 10800;
    state.timeSpent = 0;
    updateTimerDisplay();
    
    state.timerInterval = setInterval(() => {
      state.timeRemaining--;
      state.timeSpent++;
      
      updateTimerDisplay();
      
      if (state.timeRemaining <= 0) {
        clearInterval(state.timerInterval);
        alert('Time is up! Submitting your exam automatically.');
        finishExam();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const minutes = Math.floor(state.timeRemaining / 60);
    const seconds = state.timeRemaining % 60;
    examTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  // 3. Question Nav & Grid Builders
  function buildProgressGrid() {
    progressGrid.innerHTML = '';
    window.questions.forEach((q, index) => {
      const dot = document.createElement('div');
      dot.className = 'progress-dot';
      dot.textContent = index + 1;
      dot.addEventListener('click', () => {
        renderQuestion(index);
      });
      progressGrid.appendChild(dot);
    });
  }

  function updateProgressGridHighlight() {
    const dots = progressGrid.querySelectorAll('.progress-dot');
    dots.forEach((dot, index) => {
      dot.className = 'progress-dot';
      if (index === state.currentQuestionIndex) {
        dot.classList.add('active');
      }
      
      // Mark as fully answered only if all steps are completed
      const stepsCount = window.questions[index].steps.length;
      const filledSteps = state.userAnswers[index].filter(ans => ans !== '' && ans !== null).length;
      if (filledSteps === stepsCount) {
        dot.classList.add('answered');
      }
    });
  }

  function renderQuestion(index) {
    state.currentQuestionIndex = index;
    const question = window.questions[index];
    
    // Set text and indicators
    coTag.textContent = `${question.co} - ${question.coName}`;
    problemTitle.textContent = `${index + 1}. ${question.title}`;
    problemDescription.textContent = question.description;
    
    // Render steps
    stepsContainer.innerHTML = '';
    question.steps.forEach((step, stepIdx) => {
      const stepBlock = document.createElement('div');
      stepBlock.className = 'step-block';
      
      const stepHeader = document.createElement('div');
      stepHeader.className = 'step-header';
      stepHeader.textContent = `Step ${step.stepNumber} of ${question.steps.length}`;
      stepBlock.appendChild(stepHeader);
      
      const stepQText = document.createElement('div');
      stepQText.className = 'step-question';
      stepQText.textContent = step.question;
      stepBlock.appendChild(stepQText);
      
      // Render input controls depending on step type
      if (step.type === 'number') {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'step-input-field';
        input.placeholder = step.placeholder || 'Enter your numerical answer';
        input.value = state.userAnswers[index][stepIdx];
        
        input.addEventListener('input', (e) => {
          state.userAnswers[index][stepIdx] = e.target.value.trim();
          updateProgressGridHighlight();
        });
        
        stepBlock.appendChild(input);
      } else if (step.type === 'choice') {
        const optionsList = document.createElement('div');
        optionsList.className = 'step-options-container';
        
        step.options.forEach((option, optIdx) => {
          const label = document.createElement('label');
          label.className = 'step-option-label';
          if (state.userAnswers[index][stepIdx] === optIdx) {
            label.classList.add('selected');
          }
          
          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = `step-${index}-${stepIdx}`;
          radio.className = 'step-radio';
          radio.value = optIdx;
          radio.checked = state.userAnswers[index][stepIdx] === optIdx;
          
          radio.addEventListener('change', () => {
            state.userAnswers[index][stepIdx] = optIdx;
            
            // Toggle highlight visual class within this step's options
            const labels = optionsList.querySelectorAll('.step-option-label');
            labels.forEach((l, lIdx) => {
              if (lIdx === optIdx) {
                l.classList.add('selected');
              } else {
                l.classList.remove('selected');
              }
            });
            updateProgressGridHighlight();
          });
          
          label.appendChild(radio);
          label.appendChild(document.createTextNode(option));
          optionsList.appendChild(label);
        });
        
        stepBlock.appendChild(optionsList);
      }
      
      stepsContainer.appendChild(stepBlock);
    });
    
    // Update navigation states
    updateNavigationButtons();
    updateProgressGridHighlight();
  }

  function updateNavigationButtons() {
    if (state.currentQuestionIndex === 0) {
      btnPrev.disabled = true;
    } else {
      btnPrev.disabled = false;
    }
    
    if (state.currentQuestionIndex === window.questions.length - 1) {
      btnNext.style.display = 'none';
      btnSubmit.style.display = 'inline-flex';
    } else {
      btnNext.style.display = 'inline-flex';
      btnSubmit.style.display = 'none';
    }
  }

  // Nav Actions
  btnPrev.addEventListener('click', () => {
    if (state.currentQuestionIndex > 0) {
      renderQuestion(state.currentQuestionIndex - 1);
    }
  });

  btnNext.addEventListener('click', () => {
    if (state.currentQuestionIndex < window.questions.length - 1) {
      renderQuestion(state.currentQuestionIndex + 1);
    }
  });

  btnSubmit.addEventListener('click', () => {
    // Count empty steps
    let unfilledCount = 0;
    state.userAnswers.forEach(answersList => {
      answersList.forEach(ans => {
        if (ans === '' || ans === null) unfilledCount++;
      });
    });
    
    let message = 'Are you sure you want to submit the exam?';
    if (unfilledCount > 0) {
      message = `You have left ${unfilledCount} steps unanswered. Do you still want to submit the exam?`;
    }
    
    if (confirm(message)) {
      finishExam();
    }
  });

  // 4. Score Evaluation Logic
  function evaluateStepAnswer(userAnswer, stepData) {
    if (userAnswer === '' || userAnswer === null) return false;
    
    if (stepData.type === 'choice') {
      return parseInt(userAnswer) === stepData.correct;
    }
    
    if (stepData.type === 'number') {
      // Evaluate string / float matches
      const userStr = userAnswer.toString().replace(/\s+/g, '').toLowerCase();
      
      // 1. Check exact match in array (covers fractions like "1/9")
      const matches = stepData.correct.map(c => c.toString().replace(/\s+/g, '').toLowerCase());
      if (matches.includes(userStr)) {
        return true;
      }
      
      // 2. Evaluate fraction input mathematically if possible
      let userNum = parseFloat(userStr);
      if (userStr.includes('/')) {
        const parts = userStr.split('/');
        if (parts.length === 2) {
          const num = parseFloat(parts[0]);
          const den = parseFloat(parts[1]);
          if (!isNaN(num) && !isNaN(den) && den !== 0) {
            userNum = num / den;
          }
        }
      }
      
      // 3. Float comparisons with tolerance check
      if (!isNaN(userNum)) {
        for (let correctVal of stepData.correct) {
          if (typeof correctVal === 'number') {
            if (Math.abs(userNum - correctVal) <= 0.015) {
              return true;
            }
          } else if (correctVal.toString().includes('/')) {
            // Parse correct fraction
            const parts = correctVal.split('/');
            const num = parseFloat(parts[0]);
            const den = parseFloat(parts[1]);
            if (den !== 0) {
              const fractionVal = num / den;
              if (Math.abs(userNum - fractionVal) <= 0.015) {
                return true;
              }
            }
          }
        }
      }
    }
    
    return false;
  }

  function finishExam() {
    clearInterval(state.timerInterval);
    screenExam.classList.remove('active');
    screenResults.classList.add('active');
    
    generateDashboard();
  }

  function generateDashboard() {
    let totalSteps = 0;
    let correctSteps = 0;
    
    // Group and track by CO
    // Each CO has 2 problems, containing 3 steps each => 6 steps total per CO
    const coData = {
      CO1: { name: "Random Variables & Distributions", total: 0, correct: 0 },
      CO2: { name: "Standard Discrete Distributions", total: 0, correct: 0 },
      CO3: { name: "Standard Continuous Distributions", total: 0, correct: 0 },
      CO4: { name: "Large Sample Tests", total: 0, correct: 0 },
      CO5: { name: "Small Sample & Chi-Square Tests", total: 0, correct: 0 }
    };
    
    // Clear containers
    coBarsContainer.innerHTML = '';
    reviewCardsContainer.innerHTML = '';
    
    window.questions.forEach((q, index) => {
      const reviewCard = document.createElement('div');
      reviewCard.className = 'review-card';
      
      const reviewMeta = document.createElement('div');
      reviewMeta.className = 'review-meta';
      reviewMeta.innerHTML = `<span class="review-badge-co">${q.co}</span>`;
      reviewCard.appendChild(reviewMeta);
      
      const reviewTitle = document.createElement('div');
      reviewTitle.className = 'review-question';
      reviewTitle.style.fontWeight = '700';
      reviewTitle.textContent = `${index + 1}. ${q.title}`;
      reviewCard.appendChild(reviewTitle);
      
      const reviewDesc = document.createElement('div');
      reviewDesc.style.fontSize = '0.95rem';
      reviewDesc.style.color = 'var(--text-muted)';
      reviewDesc.style.marginBottom = '1.25rem';
      reviewDesc.textContent = q.description;
      reviewCard.appendChild(reviewDesc);
      
      // Process each step
      q.steps.forEach((step, stepIdx) => {
        totalSteps++;
        coData[q.co].total++;
        
        const userAns = state.userAnswers[index][stepIdx];
        const isCorrect = evaluateStepAnswer(userAns, step);
        
        if (isCorrect) {
          correctSteps++;
          coData[q.co].correct++;
        }
        
        // Build review step block UI
        const stepBlock = document.createElement('div');
        stepBlock.className = `review-step-block ${isCorrect ? 'correct' : 'incorrect'}`;
        
        // Display answer details
        let displayUserAns = userAns === '' || userAns === null ? 'No response' : userAns;
        if (step.type === 'choice' && userAns !== '' && userAns !== null) {
          displayUserAns = `${parseInt(userAns) + 1}. ${step.options[parseInt(userAns)]}`;
        }
        
        let displayCorrectAns = step.correct;
        if (step.type === 'choice') {
          displayCorrectAns = `${step.correct + 1}. ${step.options[step.correct]}`;
        } else if (Array.isArray(step.correct)) {
          displayCorrectAns = step.correct.join(' or ');
        }
        
        stepBlock.innerHTML = `
          <div class="review-step-status ${isCorrect ? 'correct' : 'incorrect'}">
            STEP ${step.stepNumber}: ${isCorrect ? 'CORRECT' : 'INCORRECT / INCOMPLETE'}
          </div>
          <div style="font-weight: 500; margin-bottom: 0.5rem; font-size: 0.95rem;">${step.question}</div>
          <div class="review-step-ans">
            <span style="color: var(--text-muted);">Your Response:</span> 
            <span style="font-weight: 600; color: ${isCorrect ? 'var(--color-secondary)' : '#f87171'};">${displayUserAns}</span>
          </div>
          <div class="review-step-ans" style="margin-bottom: 0.8rem;">
            <span style="color: var(--text-muted);">Correct Answer:</span> 
            <span style="font-weight: 600; color: var(--text-highlight);">${displayCorrectAns}</span>
          </div>
          <div class="review-explanation">
            <strong>Explanation:</strong> ${step.explanation}
          </div>
        `;
        
        reviewCard.appendChild(stepBlock);
      });
      
      reviewCardsContainer.appendChild(reviewCard);
    });
    
    // Set Dashboard Summaries
    const percent = Math.round((correctSteps / totalSteps) * 100);
    resultScorePercent.textContent = `${percent}%`;
    resultScoreRaw.textContent = `${correctSteps} / ${totalSteps} Steps Correct`;
    
    resultStudentName.textContent = state.studentName;
    resultStudentRoll.textContent = state.studentRoll;
    
    // Timer details
    const minSpent = Math.floor(state.timeSpent / 60);
    const secSpent = state.timeSpent % 60;
    statTimeTaken.textContent = `${minSpent.toString().padStart(2, '0')}:${secSpent.toString().padStart(2, '0')}`;
    
    // Accuracy
    statAccuracy.textContent = `${percent}%`;
    
    // Satisfied COs (threshold: >= 50% steps correct inside that CO, meaning at least 3 out of 6 correct)
    let cosPassed = 0;
    Object.keys(coData).forEach(coKey => {
      const co = coData[coKey];
      const coPercent = co.total > 0 ? Math.round((co.correct / co.total) * 100) : 0;
      if (coPercent >= 50) {
        cosPassed++;
      }
      
      // Render CO Bar
      const coBar = document.createElement('div');
      coBar.className = 'co-bar-item';
      
      let fillClass = 'fill-low';
      if (coPercent >= 80) {
        fillClass = 'fill-high';
      } else if (coPercent >= 50) {
        fillClass = 'fill-mid';
      }
      
      coBar.innerHTML = `
        <div class="co-bar-header">
          <span class="co-bar-name">${coKey}: ${co.name}</span>
          <span class="co-bar-score">${co.correct} / ${co.total} Steps (${coPercent}%)</span>
        </div>
        <div class="co-progress-track">
          <div class="co-progress-fill ${fillClass}" style="width: ${coPercent}%"></div>
        </div>
      `;
      coBarsContainer.appendChild(coBar);
    });
    
    statCoPassed.textContent = `${cosPassed} / 5`;
  }

  // 5. Restart Control
  btnRestart.addEventListener('click', () => {
    state.studentName = '';
    state.studentRoll = '';
    state.currentQuestionIndex = 0;
    state.userAnswers = [];
    state.timeRemaining = 1200;
    state.timeSpent = 0;
    clearInterval(state.timerInterval);
    
    // Reset inputs
    studentNameInput.value = '';
    studentRollInput.value = '';
    
    // Move to welcome screen
    screenResults.classList.remove('active');
    screenWelcome.classList.add('active');
  });
});
