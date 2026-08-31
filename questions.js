const questions = [
  // CO1: Random Variables & Distributions
  {
    id: 1,
    co: "CO1",
    coName: "Random Variables & Distributions",
    title: "Continuous PDF Normalization",
    description: "A continuous random variable X has a Probability Density Function (PDF) defined as: f(x) = kx² for 0 ≤ x ≤ 3, and f(x) = 0 elsewhere.",
    steps: [
      {
        stepNumber: 1,
        question: "Solve for the normalizing constant 'k' so that f(x) is a valid PDF.",
        type: "number",
        correct: [0.111, 0.11, "1/9"],
        placeholder: "Enter value of k (e.g. 0.111 or 1/9)",
        explanation: "Since the total probability must equal 1, we integrate f(x) from 0 to 3: ∫₀³ kx² dx = k [x³/3]₀³ = 9k = 1. Thus, k = 1/9 ≈ 0.111."
      },
      {
        stepNumber: 2,
        question: "Identify the correct expression for the Cumulative Distribution Function F(x) when 0 ≤ x ≤ 3.",
        type: "choice",
        options: [
          "F(x) = x / 3",
          "F(x) = x² / 9",
          "F(x) = x³ / 27",
          "F(x) = x⁴ / 81"
        ],
        correct: 2,
        explanation: "The CDF is F(x) = ∫₀ˣ f(t) dt = ∫₀ˣ (1/9)t² dt = [t³/27]₀ˣ = x³/27."
      },
      {
        stepNumber: 3,
        question: "Calculate the probability P(1 ≤ X ≤ 2) using your CDF.",
        type: "number",
        correct: [0.259, 0.26, "7/27"],
        placeholder: "Enter probability (e.g. 0.259 or 7/27)",
        explanation: "P(1 ≤ X ≤ 2) = F(2) - F(1) = 2³/27 - 1³/27 = 8/27 - 1/27 = 7/27 ≈ 0.259."
      }
    ]
  },
  {
    id: 2,
    co: "CO1",
    coName: "Random Variables & Distributions",
    title: "Discrete PMF Normalization",
    description: "A discrete random variable X has a Probability Mass Function (PMF) defined as: p(x) = cx² for x = 1, 2, 3.",
    steps: [
      {
        stepNumber: 1,
        question: "Solve for the normalizing constant 'c' so that p(x) is a valid PMF.",
        type: "number",
        correct: [0.071, 0.07, "1/14"],
        placeholder: "Enter value of c (e.g. 0.071 or 1/14)",
        explanation: "For a valid PMF, ∑ p(x) = 1. Therefore, c(1² + 2² + 3²) = c(1 + 4 + 9) = 14c = 1. Thus, c = 1/14 ≈ 0.071."
      },
      {
        stepNumber: 2,
        question: "Calculate the cumulative probability P(X ≤ 2).",
        type: "number",
        correct: [0.357, 0.36, "5/14"],
        placeholder: "Enter P(X ≤ 2) (e.g. 0.357 or 5/14)",
        explanation: "P(X ≤ 2) = p(1) + p(2) = c(1² + 2²) = 5c = 5/14 ≈ 0.357."
      },
      {
        stepNumber: 3,
        question: "Compute the expectation E(X) of this discrete distribution.",
        type: "number",
        correct: [2.571, 2.57, "36/14", "18/7"],
        placeholder: "Enter E(X) (e.g. 2.571 or 18/7)",
        explanation: "E(X) = ∑ x·p(x) = 1·c(1) + 2·c(4) + 3·c(9) = c(1 + 8 + 27) = 36c = 36/14 = 18/7 ≈ 2.571."
      }
    ]
  },

  // CO2: Standard Discrete Distributions
  {
    id: 3,
    co: "CO2",
    coName: "Standard Discrete Distributions",
    title: "Poisson Approximation",
    description: "If 3% of the bolts produced by an automated machine are defective, find the probability that a random box of 100 bolts contains exactly 2 defectives.",
    steps: [
      {
        stepNumber: 1,
        question: "Find the mean parameter (λ) for the Poisson approximation.",
        type: "number",
        correct: [3, 3.0],
        placeholder: "Enter λ",
        explanation: "The mean parameter λ is given by n·p = 100 · 0.03 = 3."
      },
      {
        stepNumber: 2,
        question: "Identify the correct formula for evaluating P(X = 2) under this Poisson model.",
        type: "choice",
        options: [
          "P(X = 2) = e⁻³ · 3¹ / 1!",
          "P(X = 2) = e⁻³ · 3² / 2!",
          "P(X = 2) = e⁻³ · 3³ / 3!",
          "P(X = 2) = e⁻³ · 3⁰ / 0!"
        ],
        correct: 1,
        explanation: "Using the Poisson PMF formula: P(X = k) = e^{-λ} λᵏ / k!, we get P(X = 2) = e⁻³ · 3² / 2!."
      },
      {
        stepNumber: 3,
        question: "Calculate the numerical probability of finding exactly 2 defective bolts (to 3 decimal places).",
        type: "number",
        correct: [0.224, 0.22],
        placeholder: "Enter probability (e.g. 0.224)",
        explanation: "P(X = 2) = e⁻³ · 9 / 2 = 4.5 · e⁻³ ≈ 4.5 · 0.049787 = 0.224."
      }
    ]
  },
  {
    id: 4,
    co: "CO2",
    coName: "Standard Discrete Distributions",
    title: "Geometric Distribution",
    description: "A marksman hits a target with probability p = 0.2 on any single shot. Find the probability that the first successful hit occurs exactly on the 5th shot.",
    steps: [
      {
        stepNumber: 1,
        question: "Find the probability of failure (q) on any given shot.",
        type: "number",
        correct: [0.8, 0.80],
        placeholder: "Enter q",
        explanation: "The probability of failure q = 1 - p = 1 - 0.2 = 0.8."
      },
      {
        stepNumber: 2,
        question: "Select the probability formula for the first success occurring on the k-th attempt.",
        type: "choice",
        options: [
          "P(X = k) = pᵏ",
          "P(X = k) = qᵏ⁻¹ · p",
          "P(X = k) = qᵏ · p",
          "P(X = k) = (1 - p)ᵏ⁻¹"
        ],
        correct: 1,
        explanation: "Under the Geometric PMF, for success to occur on the k-th trial, there must be k-1 failures followed by 1 success: P(X = k) = q^(k-1) · p."
      },
      {
        stepNumber: 3,
        question: "Calculate the probability that the first successful hit is on the 5th shot (to 4 decimal places).",
        type: "number",
        correct: [0.0819, 0.082],
        placeholder: "Enter probability (e.g. 0.0819)",
        explanation: "P(X = 5) = q⁴ · p = (0.8)⁴ · 0.2 = 0.4096 · 0.2 = 0.08192 ≈ 0.0819."
      }
    ]
  },

  // CO3: Standard Continuous Distributions
  {
    id: 5,
    co: "CO3",
    coName: "Standard Continuous Distributions",
    title: "Exponential Distribution",
    description: "The time required to complete a critical server repair follows an exponential distribution with a mean of 2 hours. Find the probability that a repair takes longer than 4 hours.",
    steps: [
      {
        stepNumber: 1,
        question: "Find the rate parameter (λ) for this distribution.",
        type: "number",
        correct: [0.5, 0.50, "1/2"],
        placeholder: "Enter λ",
        explanation: "For exponential distribution, Mean = 1/λ. Hence, 2 = 1/λ => λ = 1/2 = 0.5."
      },
      {
        stepNumber: 2,
        question: "Identify the algebraic expression representing P(X > 4).",
        type: "choice",
        options: [
          "P(X > 4) = 1 - e⁻²",
          "P(X > 4) = e⁻⁴ˡ",
          "P(X > 4) = e⁻²ˡ",
          "P(X > 4) = 1 - e⁻⁴ˡ"
        ],
        correct: 1,
        explanation: "The survival function for an exponential distribution is P(X > x) = e^{-λx}. For x = 4, P(X > 4) = e⁻⁴ˡ."
      },
      {
        stepNumber: 3,
        question: "Compute the probability value P(X > 4) to 3 decimal places.",
        type: "number",
        correct: [0.135, 0.14, 0.13],
        placeholder: "Enter probability (e.g. 0.135)",
        explanation: "P(X > 4) = e^{-4·(0.5)} = e⁻² ≈ 0.135."
      }
    ]
  },
  {
    id: 6,
    co: "CO3",
    coName: "Standard Continuous Distributions",
    title: "Normal Distribution Mappings",
    description: "A random variable X is normally distributed with mean μ = 50 and standard deviation σ = 10. Find the probability P(X > 65).",
    steps: [
      {
        stepNumber: 1,
        question: "Determine the standard normal score (Z) corresponding to X = 65.",
        type: "number",
        correct: [1.5, 1.50],
        placeholder: "Enter Z score",
        explanation: "Z = (X - μ) / σ = (65 - 50) / 10 = 15 / 10 = 1.5."
      },
      {
        stepNumber: 2,
        question: "Express the probability P(Z > 1.5) in terms of standard normal cumulative distribution Φ(1.5).",
        type: "choice",
        options: [
          "P(Z > 1.5) = Φ(1.5)",
          "P(Z > 1.5) = 1 - Φ(1.5)",
          "P(Z > 1.5) = Φ(1.5) - 0.5",
          "P(Z > 1.5) = 0.5 - Φ(1.5)"
        ],
        correct: 1,
        explanation: "By symmetry and properties of standard normal CDF, P(Z > z) = 1 - P(Z ≤ z) = 1 - Φ(z)."
      },
      {
        stepNumber: 3,
        question: "Given Φ(1.5) = 0.9332 from normal tables, calculate the probability P(X > 65).",
        type: "number",
        correct: [0.0668, 0.067, 0.07],
        placeholder: "Enter probability (e.g. 0.0668)",
        explanation: "P(Z > 1.5) = 1 - Φ(1.5) = 1 - 0.9332 = 0.0668."
      }
    ]
  },

  // CO4: Large Sample Tests
  {
    id: 7,
    co: "CO4",
    coName: "Large Sample Tests",
    title: "Z-Test for Proportions",
    description: "A coin is tossed 10,000 times and turns up heads 5,195 times. We wish to test if the coin is unbiased at a 5% level of significance.",
    steps: [
      {
        stepNumber: 1,
        question: "Calculate the standard error (SE) of the proportion assuming the coin is unbiased (p = 0.5).",
        type: "number",
        correct: [0.005, 0.0050],
        placeholder: "Enter standard error",
        explanation: "SE = √(p·q / n) = √(0.5 · 0.5 / 10000) = √(0.25 / 10000) = 0.5 / 100 = 0.005."
      },
      {
        stepNumber: 2,
        question: "Compute the calculated absolute value of test statistic Z.",
        type: "number",
        correct: [3.9, 3.90],
        placeholder: "Enter calculated |Z|",
        explanation: "Calculated proportion p̂ = 5195/10000 = 0.5195. Z = (p̂ - p) / SE = (0.5195 - 0.5) / 0.005 = 0.0195 / 0.005 = 3.9."
      },
      {
        stepNumber: 3,
        question: "Given critical value Z_critical = 1.96 for a two-tailed test at 5% LOS, select the correct statistical decision.",
        type: "choice",
        options: [
          "Reject H0 (Coin is biased)",
          "Accept H0 (Coin is unbiased)",
          "Inconclusive"
        ],
        correct: 0,
        explanation: "Since calculated |Z| = 3.9 > Z_critical = 1.96, we reject H0. The coin is biased."
      }
    ]
  },
  {
    id: 8,
    co: "CO4",
    coName: "Large Sample Tests",
    title: "Z-Test for Difference of Means",
    description: "Two large random samples of sizes 1,000 and 2,000 have means 67.5 and 68.0 inches respectively. Test if they are drawn from the same population with SD 2.5 inches.",
    steps: [
      {
        stepNumber: 1,
        question: "Calculate the standard error of the difference between the two means.",
        type: "number",
        correct: [0.0968, 0.097, 0.10, 0.096],
        placeholder: "Enter standard error (e.g. 0.0968)",
        explanation: "SE = √[σ²(1/n₁ + 1/n₂)] = √[2.5²(1/1000 + 1/2000)] = √[6.25 · 0.0015] = √0.009375 ≈ 0.0968."
      },
      {
        stepNumber: 2,
        question: "Compute the absolute test statistic Z.",
        type: "number",
        correct: [5.16, 5.2, 5.165],
        placeholder: "Enter |Z| value",
        explanation: "Z = |x̄₁ - x̄₂| / SE = |67.5 - 68.0| / 0.0968 = 0.5 / 0.0968 ≈ 5.16."
      },
      {
        stepNumber: 3,
        question: "State the statistical conclusion at the 5% level of significance (Z_critical = 1.96).",
        type: "choice",
        options: [
          "Accept H0: The samples come from the same population.",
          "Reject H0: The sample means differ significantly; they are from different populations.",
          "Inconclusive"
        ],
        correct: 1,
        explanation: "Since calculated |Z| = 5.16 > Z_critical = 1.96, we reject the null hypothesis H0. The means differ significantly."
      }
    ]
  },

  // CO5: Small Sample & Chi-Square Tests
  {
    id: 9,
    co: "CO5",
    coName: "Small Sample & Chi-Square Tests",
    title: "Snedecor's F-Test",
    description: "Two samples of sizes n₁ = 9 and n₂ = 10 have sums of squares of deviations from their respective means equal to 80 and 104. Test if they come from populations with equal variances.",
    steps: [
      {
        stepNumber: 1,
        question: "Compute the unbiased sample variance s₁² for the first sample.",
        type: "number",
        correct: [10, 10.0],
        placeholder: "Enter s₁²",
        explanation: "Unbiased sample variance s₁² = Sum of Squares / (n₁ - 1) = 80 / (9 - 1) = 80 / 8 = 10."
      },
      {
        stepNumber: 2,
        question: "Compute the calculated F-statistic (F = larger variance / smaller variance). Note that s₂² = 104/9 ≈ 11.56.",
        type: "number",
        correct: [1.156, 1.16, 1.15],
        placeholder: "Enter F value (e.g. 1.156)",
        explanation: "s₂² = 104 / (10 - 1) = 104 / 9 ≈ 11.556. F = s₂² / s₁² = 11.556 / 10 ≈ 1.156."
      },
      {
        stepNumber: 3,
        question: "Given critical F_critical(9, 8) = 3.39 at 5% LOS, what is the conclusion regarding the variances?",
        type: "choice",
        options: [
          "Accept H0 (Variances are equal)",
          "Reject H0 (Variances are significantly different)"
        ],
        correct: 0,
        explanation: "Since calculated F = 1.156 < F_critical = 3.39, we accept H0. The variances are equal."
      }
    ]
  },
  {
    id: 10,
    co: "CO5",
    coName: "Small Sample & Chi-Square Tests",
    title: "Chi-Square Goodness of Fit",
    description: "A six-sided die is thrown 60 times with face frequencies 1 to 6 as: 8, 12, 15, 7, 11, 7. Test if the die is honest.",
    steps: [
      {
        stepNumber: 1,
        question: "What is the expected frequency (E) for each face under the null hypothesis that the die is honest?",
        type: "number",
        correct: [10, 10.0],
        placeholder: "Enter expected frequency",
        explanation: "Since there are 6 faces and 60 rolls, for an honest die, each face is expected to appear with equal frequency: E = 60 / 6 = 10."
      },
      {
        stepNumber: 2,
        question: "Calculate the test statistic χ² value.",
        type: "number",
        correct: [5.2, 5.20],
        placeholder: "Enter χ²",
        explanation: "χ² = ∑ (O - E)² / E = [(8-10)² + (12-10)² + (15-10)² + (7-10)² + (11-10)² + (7-10)²] / 10 = [4 + 4 + 25 + 9 + 1 + 9] / 10 = 52 / 10 = 5.2."
      },
      {
        stepNumber: 3,
        question: "Given critical χ²_critical = 11.07 for df = 5 at 5% LOS, what is your conclusion?",
        type: "choice",
        options: [
          "Accept H0 (Die is honest)",
          "Reject H0 (Die is biased)"
        ],
        correct: 0,
        explanation: "Since calculated χ² = 5.2 < χ²_critical = 11.07, we accept H0. The die is honest."
      }
    ]
  }
];

if (typeof window !== 'undefined') {
  window.questions = questions;
}
