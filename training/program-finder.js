document.addEventListener("DOMContentLoaded", () => {
  const finderSection = document.querySelector(".program-finder-section");
  const stepHost = document.querySelector("[data-quiz-step]");
  const progressLabel = document.querySelector("[data-quiz-progress-label]");
  const progressBar = document.querySelector("[data-quiz-progress-bar]");
  const backButton = document.querySelector("[data-quiz-back]");
  const restartButton = document.querySelector("[data-quiz-restart]");

  if (!finderSection || !stepHost || !progressLabel || !progressBar || !backButton || !restartButton) {
    return;
  }

  const QUIZ_QUESTIONS = [
    {
      id: "situation",
      label: "What best describes your current situation?",
      options: [
        { value: "care", label: "I need trusted care for my existing dog." },
        { value: "training", label: "My dog needs professional training." },
        { value: "learn", label: "I want to learn how to train my dog." },
        { value: "puppy", label: "I'm looking for a future puppy." }
      ]
    },
    {
      id: "goal",
      label: "What is your primary goal?",
      options: [
        { value: "maintain", label: "Maintain existing manners and structure." },
        { value: "improve", label: "Improve obedience or behavior." },
        { value: "skills", label: "Develop my own training skills." },
        { value: "puppy", label: "Bring home a professionally selected and trained puppy." }
      ]
    },
    {
      id: "challenge",
      label: "What is your biggest challenge?",
      options: [
        { value: "trust", label: "Finding someone I trust." },
        { value: "time", label: "Limited time to train." },
        { value: "howto", label: "Not knowing how to train effectively." },
        { value: "puppy", label: "Finding the right puppy or breeder." },
        { value: "behavior", label: "Addressing a specific behavioral concern." }
      ]
    },
    {
      id: "budget",
      label: "What investment range are you comfortable considering?",
      options: [
        { value: "under_500", label: "Under $500." },
        { value: "mid", label: "$500–$1,499." },
        { value: "high", label: "$1,500–$3,999." },
        { value: "premium", label: "$4,000 or more." },
        { value: "guidance", label: "I need guidance before deciding." }
      ]
    },
    {
      id: "start",
      label: "When would you ideally like to get started?",
      options: [
        { value: "asap", label: "As soon as possible." },
        { value: "month", label: "Within 30 days." },
        { value: "quarter", label: "Within three months." },
        { value: "later", label: "I'm planning ahead." }
      ]
    }
  ];

  const PROGRAM_DETAILS = {
    BRONZE: {
      name: "Crowned K9s Academy Bronze",
      anchor: "/boarding#bronze",
      ctaHref: "/contact#message",
      ctaLabel: "Check Bronze Availability",
      bullets: [
        "A structured stay that maintains good habits and reinforces existing training",
        "Consistent routines, household structure, and professional supervision",
        "Best for dogs that already have a foundation and families who need trusted care",
        "Availability is confirmed by inquiry; dates are not reserved automatically"
      ]
    },
    GOLD: {
      name: "Crowned K9s Academy Gold",
      anchor: "/boarding#gold",
      ctaHref: "https://calendly.com/crownedk9s/consultation",
      ctaLabel: "Schedule a Gold Consultation",
      bullets: [
        "Intensive, individualized residential training",
        "Done-for-you professional work with a structured owner handoff",
        "Two-Week Academy Gold is the featured program",
        "Suitability is confirmed in consultation"
      ]
    },
    TRANSFORMATION: {
      name: "Transformation Training",
      anchor: "/training#plan-ttp",
      ctaHref: "/contact#message",
      ctaLabel: "Schedule a Consultation",
      bullets: [
        "Owner-led, trainer-guided weekly sessions",
        "We guide the transformation. You build the relationship.",
        "Homework, written documentation, and unlimited consultations during the package",
        "A strong fit when you want to learn how to train your own dog"
      ]
    },
    PRIVATE: {
      name: "Individual Private Training",
      anchor: "/training#plan-private",
      ctaHref: "/contact#message",
      ctaLabel: "Schedule a Consultation",
      bullets: [
        "One focused hour of personalized professional training",
        "Useful when you want a clear starting point or a specific skill tune-up",
        "You leave with practical next steps for your household",
        "Final fit is confirmed in conversation with Crowned K9s"
      ]
    },
    FIND_MY_PUPPY: {
      name: "Find My Puppy",
      anchor: "/premium-puppy-placement#find-my-puppy",
      ctaHref: "/contact#message",
      ctaLabel: "Apply for Find My Puppy",
      bullets: [
        "Your family hires Crowned K9s first",
        "Lifestyle, preferences, household, and goals are understood before sourcing",
        "Crowned K9s manages selection, raising, training, and handoff",
        "Placements are selective; a fit call confirms suitability and investment"
      ]
    },
    CONSULTATION: {
      name: "Professional consultation",
      anchor: "/contact#message",
      ctaHref: "https://calendly.com/crownedk9s/consultation",
      ctaLabel: "Schedule a Consultation",
      bullets: [
        "A specific behavioral concern needs a conversation before a program is chosen",
        "We review safety, history, goals, and whether Academy, Transformation, or private training is appropriate",
        "This finder does not book a program for behavioral concerns",
        "Final recommendations depend on consultation and suitability"
      ]
    }
  };

  const state = {
    currentStep: 0,
    answers: {}
  };

  backButton.addEventListener("click", () => {
    if (state.currentStep > 0) {
      state.currentStep -= 1;
      render();
    }
  });

  restartButton.addEventListener("click", () => {
    state.currentStep = 0;
    state.answers = {};
    render();
    finderSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  render();

  function render() {
    const showingResult = state.currentStep >= QUIZ_QUESTIONS.length;
    const progressValue = showingResult
      ? 100
      : ((state.currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

    progressLabel.textContent = showingResult
      ? "Your recommended next step"
      : `Question ${state.currentStep + 1} of ${QUIZ_QUESTIONS.length}`;
    progressBar.style.width = `${progressValue}%`;

    backButton.hidden = state.currentStep === 0;
    restartButton.hidden = !showingResult;

    if (showingResult) {
      renderResult();
      return;
    }

    const question = QUIZ_QUESTIONS[state.currentStep];
    const selectedAnswer = state.answers[question.id]?.value;

    stepHost.innerHTML = `
      <div class="program-finder-question">
        <p class="program-finder-step-label">Question ${state.currentStep + 1}</p>
        <h3>${question.label}</h3>
        <p class="program-finder-step-helper">Choose the answer that feels closest to your real day-to-day life.</p>
        <div class="program-finder-options" role="list"></div>
      </div>
    `;

    const optionsHost = stepHost.querySelector(".program-finder-options");

    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "program-finder-option";
      if (selectedAnswer === option.value) {
        button.classList.add("is-selected");
      }
      button.textContent = option.label;
      button.addEventListener("click", () => {
        state.answers[question.id] = option;
        state.currentStep += 1;
        render();
      });
      optionsHost.appendChild(button);
    });
  }

  function renderResult() {
    const recommendation = determineRecommendation(state.answers);
    const primaryProgram = PROGRAM_DETAILS[recommendation.primaryProgram];
    const secondaryProgram = recommendation.secondaryProgram
      ? PROGRAM_DETAILS[recommendation.secondaryProgram]
      : null;
    const answerSummary = buildAnswerSummary();

    try {
      sessionStorage.setItem("ck9sFinderAnswers", JSON.stringify({
        recommendation: primaryProgram.name,
        answers: answerSummary
      }));
    } catch (error) {
      // Inquiry carry-over is optional if storage is unavailable.
    }

    stepHost.innerHTML = `
      <article class="program-result-card">
        <p class="program-result-label">${recommendation.consultFirst ? "Start with a consultation:" : "Recommended Program:"}</p>
        <h3>${primaryProgram.name}</h3>
        <p class="program-result-explanation">${recommendation.explanation}</p>
        ${recommendation.consultFirst ? '<p class="program-result-consult">A specific behavioral concern needs a professional conversation before a definitive recommendation or booking.</p>' : ""}
        <ul class="program-result-bullets">
          ${primaryProgram.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
        </ul>
        <div class="program-result-actions">
          <a href="${primaryProgram.ctaHref}" class="cta-button"${primaryProgram.ctaHref.startsWith("http") ? ' target="_blank" rel="noreferrer"' : ""}>${primaryProgram.ctaLabel}</a>
          <a href="${primaryProgram.anchor}" class="button button-secondary program-result-link">See Program Details</a>
        </div>
        ${secondaryProgram ? `<p class="program-result-secondary">Another path to discuss: <a href="${secondaryProgram.anchor}">${secondaryProgram.name}</a>.</p>` : ""}
        <div class="finder-answer-summary">
          <p>You can share these answers with us when you inquire. Nothing is sent until you submit the contact form or schedule a consultation.</p>
          <ul>
            ${answerSummary.map((item) => `<li><strong>${item.question}</strong> ${item.answer}</li>`).join("")}
          </ul>
          <a href="/contact?from=finder#message" class="button button-secondary">Add these answers to my inquiry</a>
        </div>
        <p class="program-result-consult">Final recommendations depend on consultation and suitability.</p>
      </article>
    `;
  }

  function determineRecommendation(answers) {
    const situation = answers.situation?.value;
    const goal = answers.goal?.value;
    const challenge = answers.challenge?.value;
    const budget = answers.budget?.value;
    const start = answers.start?.value;
    const wantsPuppy = situation === "puppy" || goal === "puppy" || challenge === "puppy";
    const wantsCare = situation === "care" || goal === "maintain" || challenge === "trust";
    const wantsToLearn = situation === "learn" || goal === "skills" || challenge === "howto";
    const limitedTime = challenge === "time";
    const needsProfessionalTraining = situation === "training" || goal === "improve";

    if (challenge === "behavior") {
      let suggested = "GOLD";
      if (wantsToLearn && !limitedTime) suggested = "TRANSFORMATION";
      if (wantsPuppy) suggested = "FIND_MY_PUPPY";
      return {
        primaryProgram: "CONSULTATION",
        secondaryProgram: suggested,
        consultFirst: true,
        explanation: "A specific behavioral concern should be reviewed with a trainer before we recommend a program or invite a booking. Safety, history, and the right level of support matter more than a quiz result. After that conversation, we can confirm whether Academy Gold, Transformation Training, or another path is appropriate."
      };
    }

    if (wantsPuppy && !needsProfessionalTraining) {
      return {
        primaryProgram: "FIND_MY_PUPPY",
        secondaryProgram: null,
        consultFirst: false,
        explanation: budget === "premium" || budget === "guidance"
          ? "Find My Puppy fits a family that wants help finding, raising, and training the right puppy. Placements are selective, and the published range is confirmed on a fit call."
          : "Find My Puppy is the matching path for a future puppy. The published placement range is typically higher than a training package, so a fit call is the right next step before deciding."
      };
    }

    if (wantsCare && !needsProfessionalTraining && !wantsToLearn) {
      return {
        primaryProgram: "BRONZE",
        secondaryProgram: limitedTime ? null : "TRANSFORMATION",
        consultFirst: false,
        explanation: "Academy Bronze fits a dog that already has a foundation and a family that wants trusted care, consistent routines, and reinforcement of existing training."
      };
    }

    if (wantsToLearn && !limitedTime) {
      if (budget === "under_500") {
        return {
          primaryProgram: "PRIVATE",
          secondaryProgram: "TRANSFORMATION",
          consultFirst: false,
          explanation: "Individual Private Training is a focused starting point when you want to learn how to train your dog and the investment range is under $500. A Transformation package may be the next step if you want weekly coaching."
        };
      }
      return {
        primaryProgram: "TRANSFORMATION",
        secondaryProgram: needsProfessionalTraining ? "GOLD" : "PRIVATE",
        consultFirst: false,
        explanation: "Transformation Training fits an owner who wants to learn how to train their own dog through weekly sessions, homework, and ongoing guidance."
      };
    }

    if (needsProfessionalTraining || limitedTime) {
      if (budget === "under_500" && !limitedTime) {
        return {
          primaryProgram: "PRIVATE",
          secondaryProgram: "TRANSFORMATION",
          consultFirst: false,
          explanation: "Your answers point to professional help, and the investment range is under $500. A private session is a practical first step. We can talk through Transformation or Academy after that conversation."
        };
      }
      if (wantsToLearn && budget !== "high" && budget !== "premium") {
        return {
          primaryProgram: "TRANSFORMATION",
          secondaryProgram: "GOLD",
          consultFirst: false,
          explanation: "You want better obedience or behavior and also want to build your own training skills. Transformation Training keeps you involved, with Academy Gold available if you later want trainers to lead the daily work."
        };
      }
      return {
        primaryProgram: "GOLD",
        secondaryProgram: wantsToLearn ? "TRANSFORMATION" : "BRONZE",
        consultFirst: false,
        explanation: start === "asap" || start === "month"
          ? "Academy Gold fits a household that wants professional help transforming obedience or behavior, especially when time is limited. A consultation confirms suitability before any stay is planned."
          : "Academy Gold is the intensive, done-for-you path for professional behavior and obedience work. A consultation confirms whether Gold is the right fit for your dog and timeline."
      };
    }

    return {
      primaryProgram: "TRANSFORMATION",
      secondaryProgram: "PRIVATE",
      consultFirst: false,
      explanation: "Transformation Training is a practical owner-led path when you want guided weekly coaching. A consultation can confirm whether a private session or Academy program would be a better fit."
    };
  }

  function buildAnswerSummary() {
    return QUIZ_QUESTIONS.map((question) => ({
      question: question.label,
      answer: state.answers[question.id]?.label || ""
    }));
  }
});
