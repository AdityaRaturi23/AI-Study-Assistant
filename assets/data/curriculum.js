window.StudyMateData = {
  "subjects": [
    {
      "slug": "mathematics",
      "subject_name": "Mathematics",
      "description": "High-school Algebra, Trigonometry, Calculus, Coordinate Geometry, Probability, and Series."
    },
    {
      "slug": "physics",
      "subject_name": "Physics",
      "description": "Mechanics, Waves & Oscillations, Thermodynamics, Electricity & Magnetism, and Optics."
    },
    {
      "slug": "german",
      "subject_name": "German",
      "description": "CEFR A1–A2 German vocabulary, grammar, reading comprehension, writing feedback, and conversation."
    }
  ],
  "topicsBySubject": {
    "mathematics": [
      {
        "slug": "linear-equations",
        "chapter": "Algebra",
        "topic_name": "Linear Equations",
        "difficulty_level": "Easy",
        "summary": "Solving one-variable and two-variable linear equations, slopes, and real-world modelling.",
        "explanation": "A linear equation is an algebraic equation in which every term is either a constant or the product of a constant and a single variable raised to the first power. Solving it means isolating the variable using inverse operations while keeping both sides balanced.",
        "formulas": [
          "Standard form (1 variable): $ax + b = 0 \\implies x = -\\frac{b}{a}$ ($a \\neq 0$)",
          "Slope-intercept form: $y = mx + c$",
          "Point-slope form: $y - y_1 = m(x - x_1)$",
          "Slope between two points: $m = \\frac{y_2 - y_1}{x_2 - x_1}$"
        ],
        "examples": [
          {
            "title": "Solving a multi-step linear equation",
            "problem": "Solve $3(2x - 4) = 2x + 8$.",
            "steps": [
              "Expand the left side: $6x - 12 = 2x + 8$.",
              "Subtract $2x$ from both sides: $4x - 12 = 8$.",
              "Add $12$ to both sides: $4x = 20$.",
              "Divide by $4$: $x = 5$."
            ],
            "answer": "$x = 5$"
          }
        ],
        "revisionChecklist": [
          "Always apply the same operation to both sides of the equals sign.",
          "Distribute negative signs carefully across parentheses.",
          "Substitute your final value back into the original equation to verify."
        ],
        "questions": [
          {
            "question_text": "Solve for $x$: $5x - 7 = 18$",
            "question_type": "numerical",
            "correct_answer": "5",
            "accepted_answers": [
              "5",
              "x=5",
              "x = 5"
            ],
            "difficulty": "Easy",
            "hint": "Add 7 to both sides first, then divide by 5.",
            "explanation": "Adding 7 gives $5x = 25$. Dividing by 5 yields $x = 5$.",
            "id": "seed-mathematics-linear-equations-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "linear-equations",
            "topic_name": "Linear Equations",
            "source": "seed"
          },
          {
            "question_text": "Solve for $x$: $2(3x - 5) = 4x + 6$",
            "question_type": "numerical",
            "correct_answer": "8",
            "accepted_answers": [
              "8",
              "x=8",
              "x = 8"
            ],
            "difficulty": "Medium",
            "hint": "Expand $2(3x - 5)$ before collecting $x$ terms on one side.",
            "explanation": "$6x - 10 = 4x + 6 \\implies 2x = 16 \\implies x = 8$.",
            "id": "seed-mathematics-linear-equations-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "linear-equations",
            "topic_name": "Linear Equations",
            "source": "seed"
          },
          {
            "question_text": "If $\\frac{x - 3}{2} + \\frac{x + 1}{3} = 3$, find the value of $x$.",
            "question_type": "numerical",
            "correct_answer": "5",
            "accepted_answers": [
              "5",
              "x=5",
              "x = 5"
            ],
            "difficulty": "Hard",
            "hint": "Multiply the entire equation by the LCM of 2 and 3, which is 6.",
            "explanation": "Multiplying by 6 gives $3(x-3) + 2(x+1) = 18 \\implies 5x - 7 = 18 \\implies 5x = 25 \\implies x = 5$.",
            "id": "seed-mathematics-linear-equations-3",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "linear-equations",
            "topic_name": "Linear Equations",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 1
      },
      {
        "slug": "quadratic-equations",
        "chapter": "Algebra",
        "topic_name": "Quadratic Equations",
        "difficulty_level": "Medium",
        "summary": "Factorisation, completing the square, discriminant analysis, and the quadratic formula.",
        "explanation": "A quadratic equation has degree 2 and takes the standard form $ax^2 + bx + c = 0$ where $a \\neq 0$. Its solutions (roots) represent the $x$-intercepts of the parabola $y = ax^2 + bx + c$. The discriminant $\\Delta = b^2 - 4ac$ determines whether there are two distinct real roots ($\\Delta > 0$), one repeated real root ($\\Delta = 0$), or complex roots ($\\Delta < 0$).",
        "formulas": [
          "Standard form: $ax^2 + bx + c = 0$ ($a \\neq 0$)",
          "Quadratic formula: $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$",
          "Discriminant: $\\Delta = b^2 - 4ac$",
          "Sum and product of roots: $\\alpha + \\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$"
        ],
        "examples": [
          {
            "title": "Solving by factorisation",
            "problem": "Solve $x^2 - 5x + 6 = 0$.",
            "steps": [
              "Find two numbers that multiply to $+6$ and add to $-5$: $-2$ and $-3$.",
              "Factorise: $(x - 2)(x - 3) = 0$.",
              "Set each factor to zero: $x = 2$ or $x = 3$."
            ],
            "answer": "$x = 2, 3$"
          }
        ],
        "revisionChecklist": [
          "Rearrange into $ax^2 + bx + c = 0$ before identifying $a, b, c$.",
          "Keep negative signs attached to $b$ and $c$ when substituting into the quadratic formula.",
          "Check the discriminant first to predict the nature of roots."
        ],
        "questions": [
          {
            "question_text": "What are the roots of $x^2 - 7x + 12 = 0$?",
            "question_type": "mcq",
            "options": [
              "x = 3 and x = 4",
              "x = -3 and x = -4",
              "x = 2 and x = 6",
              "x = -2 and x = 6"
            ],
            "correct_answer": "x = 3 and x = 4",
            "difficulty": "Easy",
            "hint": "Look for two numbers whose sum is 7 and product is 12.",
            "explanation": "$(x - 3)(x - 4) = 0$, so $x = 3$ and $x = 4$.",
            "id": "seed-mathematics-quadratic-equations-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "quadratic-equations",
            "topic_name": "Quadratic Equations",
            "source": "seed"
          },
          {
            "question_text": "Calculate the discriminant $\\Delta = b^2 - 4ac$ of $2x^2 - 4x + 5 = 0$.",
            "question_type": "numerical",
            "correct_answer": "-24",
            "accepted_answers": [
              "-24"
            ],
            "difficulty": "Medium",
            "hint": "Here $a = 2$, $b = -4$, and $c = 5$. Remember $(-4)^2 = +16$.",
            "explanation": "$\\Delta = (-4)^2 - 4(2)(5) = 16 - 40 = -24$.",
            "id": "seed-mathematics-quadratic-equations-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "quadratic-equations",
            "topic_name": "Quadratic Equations",
            "source": "seed"
          },
          {
            "question_text": "For what positive value of $k$ does $x^2 - kx + 9 = 0$ have equal real roots?",
            "question_type": "numerical",
            "correct_answer": "6",
            "accepted_answers": [
              "6",
              "k=6"
            ],
            "difficulty": "Hard",
            "hint": "Equal real roots occur when $\\Delta = b^2 - 4ac = 0$.",
            "explanation": "$(-k)^2 - 4(1)(9) = 0 \\implies k^2 = 36 \\implies k = 6$ (positive).",
            "id": "seed-mathematics-quadratic-equations-3",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "quadratic-equations",
            "topic_name": "Quadratic Equations",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 2
      },
      {
        "slug": "polynomials",
        "chapter": "Algebra",
        "topic_name": "Polynomials",
        "difficulty_level": "Medium",
        "summary": "Degree, zeros of polynomials, Remainder Theorem, Factor Theorem, and polynomial division.",
        "explanation": "A polynomial in $x$ is an expression of the form $P(x) = a_nx^n + \\dots + a_1x + a_0$ with non-negative integer exponents. The Factor Theorem states that $(x - c)$ is a factor of $P(x)$ if and only if $P(c) = 0$.",
        "formulas": [
          "Remainder Theorem: Remainder of $P(x) \\div (x - c)$ is $P(c)$",
          "Difference of squares: $a^2 - b^2 = (a - b)(a + b)$",
          "Sum of cubes: $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$"
        ],
        "examples": [
          {
            "title": "Using the Remainder Theorem",
            "problem": "Find the remainder when $P(x) = x^3 - 2x + 4$ is divided by $x - 2$.",
            "steps": [
              "Set $x - 2 = 0 \\implies x = 2$.",
              "Evaluate $P(2) = 2^3 - 2(2) + 4 = 8 - 4 + 4 = 8$."
            ],
            "answer": "$8$"
          }
        ],
        "revisionChecklist": [
          "Write missing degree terms with 0 coefficients during long division.",
          "Test factors of the constant term for rational roots."
        ],
        "questions": [
          {
            "question_text": "Find the remainder when $P(x) = x^2 + 3x - 5$ is divided by $(x - 2)$.",
            "question_type": "numerical",
            "correct_answer": "5",
            "accepted_answers": [
              "5"
            ],
            "difficulty": "Easy",
            "hint": "Evaluate $P(2)$ using the Remainder Theorem.",
            "explanation": "$P(2) = 2^2 + 3(2) - 5 = 4 + 6 - 5 = 5$.",
            "id": "seed-mathematics-polynomials-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "polynomials",
            "topic_name": "Polynomials",
            "source": "seed"
          },
          {
            "question_text": "If $(x - 1)$ is a factor of $x^3 - kx^2 + 4x - 2$, find $k$.",
            "question_type": "numerical",
            "correct_answer": "3",
            "accepted_answers": [
              "3"
            ],
            "difficulty": "Medium",
            "hint": "By the Factor Theorem, $P(1) = 0$.",
            "explanation": "$1 - k + 4 - 2 = 0 \\implies 3 - k = 0 \\implies k = 3$.",
            "id": "seed-mathematics-polynomials-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "polynomials",
            "topic_name": "Polynomials",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 3
      },
      {
        "slug": "inequalities",
        "chapter": "Algebra",
        "topic_name": "Inequalities",
        "difficulty_level": "Easy",
        "summary": "Linear and quadratic inequalities, interval notation, and sign reversals.",
        "explanation": "Inequalities compare two expressions using $<, \\le, >, \\ge$. Most algebraic steps behave like equations, with one critical rule: multiplying or dividing both sides by a negative number reverses the inequality sign.",
        "formulas": [
          "If $a < b$ and $c < 0$, then $ac > bc$",
          "$|x| < a \\iff -a < x < a$ ($a > 0$)",
          "$|x| > a \\iff x < -a \\text{ or } x > a$"
        ],
        "examples": [
          {
            "title": "Reversing the inequality sign",
            "problem": "Solve $-3x + 5 \\le 17$.",
            "steps": [
              "Subtract 5: $-3x \\le 12$.",
              "Divide by $-3$ and flip $\\le$ to $\\ge$: $x \\ge -4$."
            ],
            "answer": "$x \\ge -4$"
          }
        ],
        "revisionChecklist": [
          "Flip the inequality symbol whenever multiplying or dividing by a negative value.",
          "Test boundary points when solving quadratic inequalities."
        ],
        "questions": [
          {
            "question_text": "Solve for $x$: $-2x + 4 > 10$",
            "question_type": "mcq",
            "options": [
              "x < -3",
              "x > -3",
              "x < 3",
              "x > 3"
            ],
            "correct_answer": "x < -3",
            "difficulty": "Easy",
            "hint": "Remember to reverse the sign when dividing by $-2$.",
            "explanation": "$-2x > 6 \\implies x < -3$.",
            "id": "seed-mathematics-inequalities-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "inequalities",
            "topic_name": "Inequalities",
            "source": "seed"
          },
          {
            "question_text": "How many integers satisfy $|x - 2| \\le 3$?",
            "question_type": "numerical",
            "correct_answer": "7",
            "accepted_answers": [
              "7"
            ],
            "difficulty": "Medium",
            "hint": "$-3 \\le x - 2 \\le 3 \\implies -1 \\le x \\le 5$.",
            "explanation": "The integers from $-1$ to $5$ inclusive are $-1, 0, 1, 2, 3, 4, 5$, which is 7 integers.",
            "id": "seed-mathematics-inequalities-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "inequalities",
            "topic_name": "Inequalities",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 4
      },
      {
        "slug": "functions",
        "chapter": "Algebra",
        "topic_name": "Functions",
        "difficulty_level": "Medium",
        "summary": "Domain, range, composite functions $f(g(x))$, and inverse functions $f^{-1}(x)$.",
        "explanation": "A function $f: X \\to Y$ assigns each input $x$ in the domain to exactly one output $f(x)$ in the codomain. Composite functions apply one function to the output of another, while inverse functions reverse the mapping.",
        "formulas": [
          "Composition: $(f \\circ g)(x) = f(g(x))$",
          "Inverse property: $f(f^{-1}(x)) = x$",
          "Domain restrictions: denominator $\\neq 0$, even root radicand $\\ge 0$"
        ],
        "examples": [
          {
            "title": "Finding a composite value",
            "problem": "If $f(x) = 2x + 1$ and $g(x) = x^2$, find $f(g(3))$.",
            "steps": [
              "First compute $g(3) = 3^2 = 9$.",
              "Then $f(9) = 2(9) + 1 = 19$."
            ],
            "answer": "$19$"
          }
        ],
        "revisionChecklist": [
          "Evaluate composite functions from the inside out.",
          "Swap $x$ and $y$ and solve for $y$ to find $f^{-1}(x)$."
        ],
        "questions": [
          {
            "question_text": "If $f(x) = 3x - 4$ and $g(x) = x + 2$, calculate $f(g(5))$.",
            "question_type": "numerical",
            "correct_answer": "17",
            "accepted_answers": [
              "17"
            ],
            "difficulty": "Easy",
            "hint": "Compute $g(5)$ first, then substitute into $f$.",
            "explanation": "$g(5) = 7$, and $f(7) = 3(7) - 4 = 17$.",
            "id": "seed-mathematics-functions-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "functions",
            "topic_name": "Functions",
            "source": "seed"
          },
          {
            "question_text": "If $f(x) = 2x - 6$, what is $f^{-1}(8)$?",
            "question_type": "numerical",
            "correct_answer": "7",
            "accepted_answers": [
              "7"
            ],
            "difficulty": "Medium",
            "hint": "Set $2x - 6 = 8$ and solve for $x$.",
            "explanation": "$f^{-1}(x) = \\frac{x+6}{2}$, so $f^{-1}(8) = \\frac{14}{2} = 7$.",
            "id": "seed-mathematics-functions-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "functions",
            "topic_name": "Functions",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 5
      },
      {
        "slug": "trigonometric-ratios",
        "chapter": "Trigonometry",
        "topic_name": "Trigonometric Ratios",
        "difficulty_level": "Easy",
        "summary": "Right-triangle ratios (SOH-CAH-TOA), exact values for special angles, and unit circle angles.",
        "explanation": "Trigonometric ratios relate the angles of a right-angled triangle to the ratios of its sides. On the unit circle, $\\cos\\theta$ gives the $x$-coordinate and $\\sin\\theta$ gives the $y$-coordinate.",
        "formulas": [
          "$\\sin\\theta = \\frac{\\text{Opposite}}{\\text{Hypotenuse}}$, $\\cos\\theta = \\frac{\\text{Adjacent}}{\\text{Hypotenuse}}$, $\\tan\\theta = \\frac{\\text{Opposite}}{\\text{Adjacent}}$",
          "$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$",
          "Special angles: $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, $\\tan 45^\\circ = 1$"
        ],
        "examples": [
          {
            "title": "Using SOH-CAH-TOA",
            "problem": "In a right triangle with hypotenuse 10 and angle $30^\\circ$, find the opposite side.",
            "steps": [
              "$\\sin 30^\\circ = \\frac{\\text{opp}}{10}$.",
              "$\\text{opp} = 10 \\times 0.5 = 5$."
            ],
            "answer": "$5$"
          }
        ],
        "revisionChecklist": [
          "Verify whether your angle is in degrees or radians.",
          "Remember ASTC (All, Sine, Tangent, Cosine) signs across quadrants."
        ],
        "questions": [
          {
            "question_text": "In a right-angled triangle, if the opposite side is 6 and the hypotenuse is 12, what is $\\sin\\theta$?",
            "question_type": "mcq",
            "options": [
              "0.5",
              "2",
              "0.866",
              "0.25"
            ],
            "correct_answer": "0.5",
            "difficulty": "Easy",
            "hint": "$\\sin\\theta = \\text{Opposite} / \\text{Hypotenuse}$.",
            "explanation": "$6 / 12 = 0.5$.",
            "id": "seed-mathematics-trigonometric-ratios-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "trigonometric-ratios",
            "topic_name": "Trigonometric Ratios",
            "source": "seed"
          },
          {
            "question_text": "What is the value of $\\sin^2(30^\\circ) + \\cos^2(30^\\circ)$?",
            "question_type": "numerical",
            "correct_answer": "1",
            "accepted_answers": [
              "1"
            ],
            "difficulty": "Easy",
            "hint": "Recall the Pythagorean identity or compute $(1/2)^2 + (\\sqrt{3}/2)^2$.",
            "explanation": "$1/4 + 3/4 = 1$.",
            "id": "seed-mathematics-trigonometric-ratios-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "trigonometric-ratios",
            "topic_name": "Trigonometric Ratios",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 6
      },
      {
        "slug": "trigonometric-identities",
        "chapter": "Trigonometry",
        "topic_name": "Trigonometric Identities",
        "difficulty_level": "Medium",
        "summary": "Pythagorean identities, double-angle formulas, and algebraic simplification of trig expressions.",
        "explanation": "Trigonometric identities are equations involving trig functions that hold true for every angle in their domain. They are derived from the unit circle and addition theorems.",
        "formulas": [
          "$\\sin^2\\theta + \\cos^2\\theta = 1$",
          "$1 + \\tan^2\\theta = \\sec^2\\theta$",
          "$\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$",
          "$\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta = 1 - 2\\sin^2\\theta$"
        ],
        "examples": [
          {
            "title": "Simplifying with identities",
            "problem": "Simplify $\\frac{1 - \\cos^2\\theta}{\\sin\\theta}$.",
            "steps": [
              "Replace $1 - \\cos^2\\theta$ with $\\sin^2\\theta$.",
              "Divide by $\\sin\\theta$ to get $\\sin\\theta$."
            ],
            "answer": "$\\sin\\theta$"
          }
        ],
        "revisionChecklist": [
          "Convert everything to $\\sin\\theta$ and $\\cos\\theta$ when stuck.",
          "Look for $1 - \\sin^2\\theta$ or $1 - \\cos^2\\theta$ patterns."
        ],
        "questions": [
          {
            "question_text": "Simplify $(1 - \\cos^2\\theta) / \\sin^2\\theta$ for $\\sin\\theta \\neq 0$.",
            "question_type": "numerical",
            "correct_answer": "1",
            "accepted_answers": [
              "1"
            ],
            "difficulty": "Easy",
            "hint": "Use $\\sin^2\\theta + \\cos^2\\theta = 1$.",
            "explanation": "$1 - \\cos^2\\theta = \\sin^2\\theta$, so $\\sin^2\\theta / \\sin^2\\theta = 1$.",
            "id": "seed-mathematics-trigonometric-identities-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "trigonometric-identities",
            "topic_name": "Trigonometric Identities",
            "source": "seed"
          },
          {
            "question_text": "If $\\sin\\theta = 0.6$ and $\\cos\\theta = 0.8$, what is $\\sin(2\\theta)$?",
            "question_type": "numerical",
            "correct_answer": "0.96",
            "accepted_answers": [
              "0.96",
              "24/25"
            ],
            "difficulty": "Medium",
            "hint": "Use $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$.",
            "explanation": "$2 \\times 0.6 \\times 0.8 = 0.96$.",
            "id": "seed-mathematics-trigonometric-identities-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "trigonometric-identities",
            "topic_name": "Trigonometric Identities",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 7
      },
      {
        "slug": "trigonometric-equations",
        "chapter": "Trigonometry",
        "topic_name": "Trigonometric Equations",
        "difficulty_level": "Hard",
        "summary": "Finding all angle solutions in a given interval $[0^\\circ, 360^\\circ)$ or $[0, 2\\pi)$.",
        "explanation": "Because trigonometric functions are periodic, a trig equation typically has multiple solutions inside $[0^\\circ, 360^\\circ)$. Find the reference angle in Quadrant I first, then locate all quadrants matching the sign.",
        "formulas": [
          "If $\\sin x = k$ ($k > 0$): $x = \\alpha, 180^\\circ - \\alpha$",
          "If $\\cos x = k$ ($k > 0$): $x = \\alpha, 360^\\circ - \\alpha$",
          "If $\\tan x = k$: $x = \\alpha + 180^\\circ n$"
        ],
        "examples": [
          {
            "title": "Solving on $[0^\\circ, 360^\\circ)$",
            "problem": "Solve $2\\cos x - 1 = 0$ for $0^\\circ \\le x < 360^\\circ$.",
            "steps": [
              "$\\cos x = 0.5$.",
              "Reference angle is $60^\\circ$. Cosine is positive in QI and QIV.",
              "$x = 60^\\circ, 300^\\circ$."
            ],
            "answer": "$60^\\circ, 300^\\circ$"
          }
        ],
        "revisionChecklist": [
          "Never divide by $\\sin x$ or $\\cos x$ without checking if that factor equals 0.",
          "Check the required interval endpoints."
        ],
        "questions": [
          {
            "question_text": "Solve $\\sin x = \\frac{1}{2}$ for $0^\\circ \\le x < 360^\\circ$.",
            "question_type": "mcq",
            "options": [
              "30° and 150°",
              "30° and 330°",
              "60° and 120°",
              "45° and 135°"
            ],
            "correct_answer": "30° and 150°",
            "difficulty": "Medium",
            "hint": "Sine is positive in Quadrants I and II.",
            "explanation": "Reference angle is $30^\\circ$, and $180^\\circ - 30^\\circ = 150^\\circ$.",
            "id": "seed-mathematics-trigonometric-equations-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "trigonometric-equations",
            "topic_name": "Trigonometric Equations",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 8
      },
      {
        "slug": "limits",
        "chapter": "Calculus",
        "topic_name": "Limits",
        "difficulty_level": "Medium",
        "summary": "Evaluating limits by substitution, factoring, rationalising, and limits at infinity.",
        "explanation": "A limit describes the value a function approaches as the input approaches a target value. When direct substitution gives an indeterminate form like $0/0$, factor and cancel common terms or rationalise.",
        "formulas": [
          "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ (with $x$ in radians)",
          "$\\lim_{x \\to \\infty} \\frac{1}{x^n} = 0$ ($n > 0$)"
        ],
        "examples": [
          {
            "title": "Resolving a 0/0 limit",
            "problem": "Evaluate $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.",
            "steps": [
              "Factor numerator: $\\frac{(x-3)(x+3)}{x-3}$.",
              "Cancel $(x-3)$ for $x \\neq 3$: $\\lim_{x \\to 3} (x + 3) = 6$."
            ],
            "answer": "$6$"
          }
        ],
        "revisionChecklist": [
          "Always try direct substitution first.",
          "Factor or rationalise when you obtain $0/0$."
        ],
        "questions": [
          {
            "question_text": "Evaluate $\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$.",
            "question_type": "numerical",
            "correct_answer": "8",
            "accepted_answers": [
              "8"
            ],
            "difficulty": "Easy",
            "hint": "Factor $x^2 - 16$ as $(x-4)(x+4)$.",
            "explanation": "After cancelling $(x-4)$, the limit becomes $4 + 4 = 8$.",
            "id": "seed-mathematics-limits-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "limits",
            "topic_name": "Limits",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 9
      },
      {
        "slug": "differentiation",
        "chapter": "Calculus",
        "topic_name": "Differentiation",
        "difficulty_level": "Medium",
        "summary": "Power rule, product rule, quotient rule, and the chain rule for derivatives.",
        "explanation": "The derivative $f'(x)$ measures the instantaneous rate of change (or slope of the tangent line) of $f(x)$ at any point $x$. Master the power rule first, then product, quotient, and chain rules for composite functions.",
        "formulas": [
          "Power rule: $\\frac{d}{dx}(x^n) = nx^{n-1}$",
          "Product rule: $(uv)' = u'v + uv'$",
          "Quotient rule: $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$",
          "Chain rule: $\\frac{d}{dx} f(g(x)) = f'(g(x)) \\cdot g'(x)$"
        ],
        "examples": [
          {
            "title": "Applying the Chain Rule",
            "problem": "Differentiate $y = (3x + 2)^4$.",
            "steps": [
              "Outer derivative: $4(3x + 2)^3$.",
              "Multiply by inner derivative $\\frac{d}{dx}(3x+2) = 3$.",
              "Result: $12(3x + 2)^3$."
            ],
            "answer": "$12(3x + 2)^3$"
          }
        ],
        "revisionChecklist": [
          "Do not forget to multiply by the inner derivative in the chain rule.",
          "Rewrite roots like $\\sqrt{x}$ as $x^{1/2}$ before applying the power rule."
        ],
        "questions": [
          {
            "question_text": "Find the derivative of $f(x) = 3x^2 - 5x + 7$ at $x = 2$.",
            "question_type": "numerical",
            "correct_answer": "7",
            "accepted_answers": [
              "7"
            ],
            "difficulty": "Easy",
            "hint": "First compute $f'(x) = 6x - 5$, then substitute $x = 2$.",
            "explanation": "$f'(x) = 6x - 5 \\implies f'(2) = 12 - 5 = 7$.",
            "id": "seed-mathematics-differentiation-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "differentiation",
            "topic_name": "Differentiation",
            "source": "seed"
          },
          {
            "question_text": "What is $\\frac{d}{dx}[(2x + 1)^3]$?",
            "question_type": "mcq",
            "options": [
              "6(2x + 1)^2",
              "3(2x + 1)^2",
              "2(2x + 1)^2",
              "6(2x + 1)^3"
            ],
            "correct_answer": "6(2x + 1)^2",
            "difficulty": "Medium",
            "hint": "Use the chain rule: outer derivative times derivative of $(2x + 1)$.",
            "explanation": "$3(2x + 1)^2 \\cdot 2 = 6(2x + 1)^2$.",
            "id": "seed-mathematics-differentiation-2",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "differentiation",
            "topic_name": "Differentiation",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 10
      },
      {
        "slug": "applications-of-derivatives",
        "chapter": "Calculus",
        "topic_name": "Applications of Derivatives",
        "difficulty_level": "Hard",
        "summary": "Tangents, normals, stationary points, maxima/minima optimisation, and rates of change.",
        "explanation": "Derivatives reveal where functions increase ($f'(x) > 0$), decrease ($f'(x) < 0$), or reach local maxima and minima ($f'(x) = 0$). The second derivative $f''(x)$ classifies stationary points.",
        "formulas": [
          "Stationary points: $f'(x) = 0$",
          "Local minimum: $f'(c) = 0$ and $f''(c) > 0$",
          "Local maximum: $f'(c) = 0$ and $f''(c) < 0$"
        ],
        "examples": [
          {
            "title": "Finding a minimum point",
            "problem": "Find the $x$-coordinate of the minimum of $f(x) = x^2 - 6x + 11$.",
            "steps": [
              "$f'(x) = 2x - 6 = 0 \\implies x = 3$.",
              "$f''(3) = 2 > 0$, confirming a minimum."
            ],
            "answer": "$x = 3$"
          }
        ],
        "revisionChecklist": [
          "Always verify maxima vs minima using $f''(x)$ or a sign chart.",
          "Check boundary values on closed intervals."
        ],
        "questions": [
          {
            "question_text": "At what value of $x$ does $f(x) = x^2 - 8x + 5$ have a minimum?",
            "question_type": "numerical",
            "correct_answer": "4",
            "accepted_answers": [
              "4",
              "x=4"
            ],
            "difficulty": "Medium",
            "hint": "Set $f'(x) = 0$.",
            "explanation": "$f'(x) = 2x - 8 = 0 \\implies x = 4$.",
            "id": "seed-mathematics-applications-of-derivatives-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "applications-of-derivatives",
            "topic_name": "Applications of Derivatives",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 11
      },
      {
        "slug": "basic-integration",
        "chapter": "Calculus",
        "topic_name": "Basic Integration",
        "difficulty_level": "Medium",
        "summary": "Antiderivatives, power rule for integration, and definite integrals for area under a curve.",
        "explanation": "Integration is the reverse process of differentiation. Indefinite integrals include an arbitrary constant $+C$, while definite integrals evaluate the signed area between $x = a$ and $x = b$.",
        "formulas": [
          "$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\neq -1$)",
          "$\\int_a^b f(x)\\,dx = F(b) - F(a)$"
        ],
        "examples": [
          {
            "title": "Evaluating a definite integral",
            "problem": "Compute $\\int_0^2 3x^2\\,dx$.",
            "steps": [
              "Antiderivative is $x^3$.",
              "Evaluate $[x^3]_0^2 = 2^3 - 0^3 = 8$."
            ],
            "answer": "$8$"
          }
        ],
        "revisionChecklist": [
          "Never omit $+C$ for indefinite integrals.",
          "Subtract $F(a)$ from $F(b)$ carefully in definite integrals."
        ],
        "questions": [
          {
            "question_text": "Evaluate the definite integral $\\int_0^3 2x\\,dx$.",
            "question_type": "numerical",
            "correct_answer": "9",
            "accepted_answers": [
              "9"
            ],
            "difficulty": "Easy",
            "hint": "The antiderivative of $2x$ is $x^2$.",
            "explanation": "$[x^2]_0^3 = 3^2 - 0^2 = 9$.",
            "id": "seed-mathematics-basic-integration-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "basic-integration",
            "topic_name": "Basic Integration",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 12
      },
      {
        "slug": "straight-lines",
        "chapter": "Coordinate Geometry",
        "topic_name": "Straight Lines",
        "difficulty_level": "Easy",
        "summary": "Distance, midpoint, gradient, parallel and perpendicular lines.",
        "explanation": "Coordinate geometry bridges algebra and geometry using the Cartesian plane. Parallel lines share the same slope ($m_1 = m_2$), while perpendicular lines satisfy $m_1 m_2 = -1$.",
        "formulas": [
          "Distance: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$",
          "Midpoint: $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$",
          "Perpendicular slopes: $m_1 m_2 = -1$"
        ],
        "examples": [
          {
            "title": "Perpendicular slope",
            "problem": "Find the slope of a line perpendicular to $y = 2x + 5$.",
            "steps": [
              "$m_1 = 2$.",
              "$m_2 = -\\frac{1}{m_1} = -0.5$."
            ],
            "answer": "$-0.5$"
          }
        ],
        "revisionChecklist": [
          "Rewrite $ax + by + c = 0$ into $y = mx + c$ before reading the slope."
        ],
        "questions": [
          {
            "question_text": "Find the distance between $(1, 2)$ and $(4, 6)$.",
            "question_type": "numerical",
            "correct_answer": "5",
            "accepted_answers": [
              "5"
            ],
            "difficulty": "Easy",
            "hint": "Use $\\sqrt{(4-1)^2 + (6-2)^2}$.",
            "explanation": "$\\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$.",
            "id": "seed-mathematics-straight-lines-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "straight-lines",
            "topic_name": "Straight Lines",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 13
      },
      {
        "slug": "circles",
        "chapter": "Coordinate Geometry",
        "topic_name": "Circles",
        "difficulty_level": "Medium",
        "summary": "Standard circle equation $(x-h)^2 + (y-k)^2 = r^2$, centre, radius, and tangents.",
        "explanation": "A circle is the locus of points at a fixed distance $r$ (radius) from a centre $(h, k)$.",
        "formulas": [
          "Centre-radius form: $(x - h)^2 + (y - k)^2 = r^2$",
          "General form: $x^2 + y^2 + 2gx + 2fy + c = 0$, centre $(-g, -f)$, $r = \\sqrt{g^2 + f^2 - c}$"
        ],
        "examples": [
          {
            "title": "Reading centre and radius",
            "problem": "Find the radius of $(x - 3)^2 + (y + 2)^2 = 25$.",
            "steps": [
              "Centre is $(3, -2)$.",
              "$r^2 = 25 \\implies r = 5$."
            ],
            "answer": "$5$"
          }
        ],
        "revisionChecklist": [
          "Take the square root of the right-hand side for the radius, not the number itself."
        ],
        "questions": [
          {
            "question_text": "What is the radius of the circle $(x + 1)^2 + (y - 4)^2 = 49$?",
            "question_type": "numerical",
            "correct_answer": "7",
            "accepted_answers": [
              "7"
            ],
            "difficulty": "Easy",
            "hint": "$r^2 = 49$.",
            "explanation": "$r = \\sqrt{49} = 7$.",
            "id": "seed-mathematics-circles-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "circles",
            "topic_name": "Circles",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 14
      },
      {
        "slug": "conic-sections",
        "chapter": "Coordinate Geometry",
        "topic_name": "Conic Sections",
        "difficulty_level": "Hard",
        "summary": "Parabolas, ellipses, hyperbolas, eccentricity, and foci.",
        "explanation": "Conic sections arise by intersecting a plane with a double cone. Their eccentricity $e$ distinguishes them: $e = 0$ (circle), $0 < e < 1$ (ellipse), $e = 1$ (parabola), $e > 1$ (hyperbola).",
        "formulas": [
          "Parabola: $y^2 = 4ax$",
          "Ellipse: $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$",
          "Hyperbola: $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$"
        ],
        "examples": [
          {
            "title": "Parabola focus",
            "problem": "Find the focus of $y^2 = 12x$.",
            "steps": [
              "$4a = 12 \\implies a = 3$.",
              "Focus is $(a, 0) = (3, 0)$."
            ],
            "answer": "$(3, 0)$"
          }
        ],
        "revisionChecklist": [
          "Watch the sign between the squared terms: $+$ gives an ellipse, $-$ gives a hyperbola."
        ],
        "questions": [
          {
            "question_text": "Which conic section has eccentricity $e = 1$?",
            "question_type": "mcq",
            "options": [
              "Parabola",
              "Circle",
              "Ellipse",
              "Hyperbola"
            ],
            "correct_answer": "Parabola",
            "difficulty": "Easy",
            "hint": "Circles have $e=0$, ellipses have $0<e<1$.",
            "explanation": "A parabola always has eccentricity $e = 1$.",
            "id": "seed-mathematics-conic-sections-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "conic-sections",
            "topic_name": "Conic Sections",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 15
      },
      {
        "slug": "probability",
        "chapter": "Other Topics",
        "topic_name": "Probability",
        "difficulty_level": "Easy",
        "summary": "Sample spaces, independent events, conditional probability, and complementary events.",
        "explanation": "Probability quantifies how likely an event is, ranging from 0 (impossible) to 1 (certain). Often computing $1 - P(\\text{not } A)$ is faster than counting $A$ directly.",
        "formulas": [
          "$P(A) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$",
          "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$",
          "Conditional: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$"
        ],
        "examples": [
          {
            "title": "Complementary probability",
            "problem": "If $P(\\text{rain}) = 0.35$, find $P(\\text{no rain})$.",
            "steps": [
              "$1 - 0.35 = 0.65$."
            ],
            "answer": "$0.65$"
          }
        ],
        "revisionChecklist": [
          "Check whether events are mutually exclusive or independent before multiplying or adding."
        ],
        "questions": [
          {
            "question_text": "A fair six-sided die is rolled once. What is the probability of rolling a number greater than 4?",
            "question_type": "mcq",
            "options": [
              "1/3",
              "1/2",
              "1/6",
              "2/3"
            ],
            "correct_answer": "1/3",
            "difficulty": "Easy",
            "hint": "Outcomes greater than 4 are 5 and 6.",
            "explanation": "2 out of 6 outcomes are $> 4$, giving $2/6 = 1/3$.",
            "id": "seed-mathematics-probability-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "probability",
            "topic_name": "Probability",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 16
      },
      {
        "slug": "statistics",
        "chapter": "Other Topics",
        "topic_name": "Statistics",
        "difficulty_level": "Easy",
        "summary": "Mean, median, mode, variance, and standard deviation.",
        "explanation": "Statistics summarises data using measures of central tendency (mean, median, mode) and measures of spread (range, variance, standard deviation).",
        "formulas": [
          "Mean: $\\bar{x} = \\frac{\\sum x_i}{n}$",
          "Variance: $\\sigma^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n}$"
        ],
        "examples": [
          {
            "title": "Finding the median",
            "problem": "Find the median of $4, 12, 7, 9, 2$.",
            "steps": [
              "Sort the data: $2, 4, 7, 9, 12$.",
              "Pick the middle value: $7$."
            ],
            "answer": "$7$"
          }
        ],
        "revisionChecklist": [
          "Always sort the numbers before finding the median."
        ],
        "questions": [
          {
            "question_text": "Find the mean of the numbers: $10, 14, 18, 22, 26$.",
            "question_type": "numerical",
            "correct_answer": "18",
            "accepted_answers": [
              "18"
            ],
            "difficulty": "Easy",
            "hint": "Add all 5 numbers and divide by 5.",
            "explanation": "$(10 + 14 + 18 + 22 + 26) / 5 = 90 / 5 = 18$.",
            "id": "seed-mathematics-statistics-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "statistics",
            "topic_name": "Statistics",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 17
      },
      {
        "slug": "sequences-and-series",
        "chapter": "Other Topics",
        "topic_name": "Sequences and Series",
        "difficulty_level": "Medium",
        "summary": "Arithmetic progressions (AP), geometric progressions (GP), nth terms, and finite/infinite sums.",
        "explanation": "An arithmetic sequence adds a constant difference $d$ each step, while a geometric sequence multiplies by a constant ratio $r$.",
        "formulas": [
          "AP nth term: $a_n = a_1 + (n - 1)d$",
          "AP sum: $S_n = \\frac{n}{2}(2a_1 + (n - 1)d)$",
          "GP nth term: $a_n = a_1 r^{n-1}$",
          "Infinite GP sum ($|r| < 1$): $S_\\infty = \\frac{a_1}{1 - r}$"
        ],
        "examples": [
          {
            "title": "Arithmetic nth term",
            "problem": "Find the 10th term of $3, 7, 11, 15, \\dots$",
            "steps": [
              "$a_1 = 3$, $d = 4$.",
              "$a_{10} = 3 + 9(4) = 39$."
            ],
            "answer": "$39$"
          }
        ],
        "revisionChecklist": [
          "Use $(n - 1)$ rather than $n$ when jumping from the 1st term to the nth term."
        ],
        "questions": [
          {
            "question_text": "Find the 8th term of the arithmetic sequence $5, 8, 11, 14, \\dots$",
            "question_type": "numerical",
            "correct_answer": "26",
            "accepted_answers": [
              "26"
            ],
            "difficulty": "Easy",
            "hint": "Use $a_n = a_1 + (n - 1)d$ with $a_1 = 5$ and $d = 3$.",
            "explanation": "$a_8 = 5 + 7(3) = 26$.",
            "id": "seed-mathematics-sequences-and-series-1",
            "subject_slug": "mathematics",
            "subject_name": "Mathematics",
            "topic_slug": "sequences-and-series",
            "topic_name": "Sequences and Series",
            "source": "seed"
          }
        ],
        "subject_slug": "mathematics",
        "subject_name": "Mathematics",
        "sort_order": 18
      }
    ],
    "physics": [
      {
        "slug": "motion-1d",
        "chapter": "Mechanics",
        "topic_name": "Motion in One Dimension",
        "difficulty_level": "Easy",
        "summary": "Displacement, velocity, acceleration, and the kinematic equations for uniform acceleration.",
        "visualKey": "kinematics-1d",
        "explanation": "Motion in one dimension describes an object moving along a straight line. Displacement is the vector change in position, velocity is the rate of change of displacement, and acceleration is the rate of change of velocity.",
        "siUnits": [
          "Displacement ($s$): metre ($\\text{m}$)",
          "Velocity ($v, u$): $\\text{m/s}$",
          "Acceleration ($a$): $\\text{m/s}^2$",
          "Time ($t$): second ($\\text{s}$)"
        ],
        "definitions": [
          "Speed is scalar (magnitude only); velocity is a vector (magnitude + direction).",
          "Area under a velocity-time graph gives displacement; gradient gives acceleration."
        ],
        "applications": [
          "Vehicle braking distance calculations",
          "Free-fall timing and elevator motion"
        ],
        "formulas": [
          "$v = u + at$",
          "$s = ut + \\frac{1}{2}at^2$",
          "$v^2 = u^2 + 2as$"
        ],
        "examples": [
          {
            "title": "Constant acceleration",
            "problem": "A car accelerates from rest at $2\\text{ m/s}^2$ for $5\\text{ s}$. How far does it travel?",
            "steps": [
              "$u = 0$, $a = 2\\text{ m/s}^2$, $t = 5\\text{ s}$.",
              "$s = 0(5) + \\frac{1}{2}(2)(5^2) = 25\\text{ m}$."
            ],
            "answer": "$25\\text{ m}$"
          }
        ],
        "questions": [
          {
            "question_text": "A runner accelerates uniformly from rest at $3\\text{ m/s}^2$ for $4\\text{ s}$. What is their final velocity in $\\text{m/s}$?",
            "question_type": "numerical",
            "correct_answer": "12",
            "accepted_answers": [
              "12",
              "12 m/s"
            ],
            "difficulty": "Easy",
            "hint": "Use $v = u + at$ with $u = 0$.",
            "explanation": "$v = 0 + 3 \\times 4 = 12\\text{ m/s}$.",
            "id": "seed-physics-motion-1d-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "motion-1d",
            "topic_name": "Motion in One Dimension",
            "source": "seed"
          },
          {
            "question_text": "A car travelling at $20\\text{ m/s}$ brakes uniformly to a stop over $40\\text{ m}$. Find the magnitude of deceleration in $\\text{m/s}^2$.",
            "question_type": "numerical",
            "correct_answer": "5",
            "accepted_answers": [
              "5",
              "-5",
              "5 m/s^2"
            ],
            "difficulty": "Medium",
            "hint": "Use $v^2 = u^2 + 2as$ with $v = 0$.",
            "explanation": "$0 = 20^2 + 2a(40) \\implies 80a = -400 \\implies a = -5\\text{ m/s}^2$ (magnitude $5$).",
            "id": "seed-physics-motion-1d-2",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "motion-1d",
            "topic_name": "Motion in One Dimension",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 1
      },
      {
        "slug": "motion-2d",
        "chapter": "Mechanics",
        "topic_name": "Motion in Two Dimensions",
        "difficulty_level": "Medium",
        "summary": "Projectile motion, resolving vectors into horizontal and vertical components, range and maximum height.",
        "visualKey": "projectile",
        "explanation": "In projectile motion (neglecting air resistance), horizontal velocity $v_x = v_0\\cos\\theta$ stays constant while vertical motion experiences constant downward acceleration $g \\approx 9.8\\text{ m/s}^2$. The two axes are completely independent.",
        "siUnits": [
          "Launch speed ($v_0$): $\\text{m/s}$",
          "Range ($R$) & Height ($H$): $\\text{m}$",
          "Gravitational acceleration ($g$): $9.8\\text{ m/s}^2$"
        ],
        "definitions": [
          "At the highest point of a projectile trajectory, $v_y = 0$ while $v_x$ remains non-zero."
        ],
        "applications": [
          "Sports ball trajectories",
          "Water fountain arcs and ballistics"
        ],
        "formulas": [
          "$v_x = v_0 \\cos\\theta$, $v_{0y} = v_0 \\sin\\theta$",
          "Time of flight: $T = \\frac{2 v_0 \\sin\\theta}{g}$",
          "Horizontal range: $R = \\frac{v_0^2 \\sin(2\\theta)}{g}$"
        ],
        "examples": [
          {
            "title": "Horizontal launch",
            "problem": "A ball is thrown horizontally at $10\\text{ m/s}$ from a $20\\text{ m}$ cliff ($g = 10\\text{ m/s}^2$). How far from the base does it land?",
            "steps": [
              "Vertical fall time: $20 = \\frac{1}{2}(10)t^2 \\implies t = 2\\text{ s}$.",
              "Horizontal distance: $x = 10 \\times 2 = 20\\text{ m}$."
            ],
            "answer": "$20\\text{ m}$"
          }
        ],
        "questions": [
          {
            "question_text": "At the peak of a projectile's path (launched at $45^\\circ$), what is its vertical velocity component $v_y$ in $\\text{m/s}$?",
            "question_type": "numerical",
            "correct_answer": "0",
            "accepted_answers": [
              "0"
            ],
            "difficulty": "Easy",
            "hint": "Does the projectile rise or fall at the exact highest point?",
            "explanation": "At maximum height, the vertical velocity momentarily becomes $0\\text{ m/s}$.",
            "id": "seed-physics-motion-2d-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "motion-2d",
            "topic_name": "Motion in Two Dimensions",
            "source": "seed"
          },
          {
            "question_text": "A ball is launched at $20\\text{ m/s}$ at $30^\\circ$ above horizontal. Using $g = 10\\text{ m/s}^2$, find the total time of flight in seconds.",
            "question_type": "numerical",
            "correct_answer": "2",
            "accepted_answers": [
              "2",
              "2s",
              "2 s"
            ],
            "difficulty": "Medium",
            "hint": "Use $T = \\frac{2 v_0 \\sin\\theta}{g}$ with $\\sin 30^\\circ = 0.5$.",
            "explanation": "$T = \\frac{2(20)(0.5)}{10} = 2\\text{ s}$.",
            "id": "seed-physics-motion-2d-2",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "motion-2d",
            "topic_name": "Motion in Two Dimensions",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 2
      },
      {
        "slug": "newtons-laws",
        "chapter": "Mechanics",
        "topic_name": "Newton's Laws of Motion",
        "difficulty_level": "Medium",
        "summary": "Inertia, $F_{net} = ma$, action-reaction pairs, friction, and inclined planes.",
        "visualKey": "inclined-plane",
        "explanation": "Newton's three laws govern how forces change motion. The first law defines inertia; the second relates net force to acceleration ($F_{net} = ma$); the third states forces always occur in equal and opposite pairs acting on different objects.",
        "siUnits": [
          "Force ($F$): newton ($\\text{N} = \\text{kg}\\cdot\\text{m/s}^2$)",
          "Mass ($m$): kilogram ($\\text{kg}$)",
          "Coefficient of friction ($\\mu$): dimensionless"
        ],
        "definitions": [
          "Normal force acts perpendicular to the contact surface.",
          "Friction opposes relative motion or impending motion along the surface."
        ],
        "applications": [
          "Seatbelts and airbags (inertia)",
          "Rocket propulsion (action-reaction)",
          "Ramps and braking systems"
        ],
        "formulas": [
          "$\\vec{F}_{net} = m\\vec{a}$",
          "Weight: $W = mg$",
          "Kinetic friction: $f_k = \\mu_k N$"
        ],
        "examples": [
          {
            "title": "Block with friction",
            "problem": "A $4\\text{ kg}$ block is pushed with $20\\text{ N}$ against a friction force of $8\\text{ N}$. Find its acceleration.",
            "steps": [
              "Net force: $F_{net} = 20 - 8 = 12\\text{ N}$.",
              "$a = F_{net}/m = 12/4 = 3\\text{ m/s}^2$."
            ],
            "answer": "$3\\text{ m/s}^2$"
          }
        ],
        "questions": [
          {
            "question_text": "A net force of $24\\text{ N}$ acts on a $6\\text{ kg}$ mass. What is its acceleration in $\\text{m/s}^2$?",
            "question_type": "numerical",
            "correct_answer": "4",
            "accepted_answers": [
              "4"
            ],
            "difficulty": "Easy",
            "hint": "Apply $F_{net} = ma$.",
            "explanation": "$a = 24 / 6 = 4\\text{ m/s}^2$.",
            "id": "seed-physics-newtons-laws-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "newtons-laws",
            "topic_name": "Newton's Laws of Motion",
            "source": "seed"
          },
          {
            "question_text": "A $5\\text{ kg}$ crate on a horizontal floor ($g = 10\\text{ m/s}^2$, $\\mu_k = 0.2$) is pulled horizontally with $25\\text{ N}$. Find its acceleration in $\\text{m/s}^2$.",
            "question_type": "numerical",
            "correct_answer": "3",
            "accepted_answers": [
              "3"
            ],
            "difficulty": "Medium",
            "hint": "First calculate normal force $N = mg$ and friction $f_k = \\mu_k N$.",
            "explanation": "$N = 50\\text{ N}$, $f_k = 0.2 \\times 50 = 10\\text{ N}$. $F_{net} = 25 - 10 = 15\\text{ N}$, so $a = 15/5 = 3\\text{ m/s}^2$.",
            "id": "seed-physics-newtons-laws-2",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "newtons-laws",
            "topic_name": "Newton's Laws of Motion",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 3
      },
      {
        "slug": "work-energy-power",
        "chapter": "Mechanics",
        "topic_name": "Work, Energy and Power",
        "difficulty_level": "Medium",
        "summary": "Mechanical work, kinetic and gravitational potential energy, conservation of energy, and power.",
        "visualKey": "force-diagram",
        "explanation": "Work transfers energy when a force causes displacement along the force direction. When only conservative forces act, total mechanical energy $KE + PE$ remains constant.",
        "siUnits": [
          "Work & Energy: joule ($\\text{J} = \\text{N}\\cdot\\text{m}$)",
          "Power ($P$): watt ($\\text{W} = \\text{J/s}$)"
        ],
        "definitions": [
          "Power is the rate at which work is done or energy is transferred."
        ],
        "applications": [
          "Hydroelectric turbines",
          "Roller coaster energy transformations"
        ],
        "formulas": [
          "$W = Fd\\cos\\theta$",
          "$KE = \\frac{1}{2}mv^2$",
          "$PE = mgh$",
          "$P = \\frac{W}{t} = Fv$"
        ],
        "examples": [
          {
            "title": "Kinetic energy",
            "problem": "Find the kinetic energy of a $2\\text{ kg}$ ball moving at $6\\text{ m/s}$.",
            "steps": [
              "$KE = \\frac{1}{2}(2)(6^2) = 36\\text{ J}$."
            ],
            "answer": "$36\\text{ J}$"
          }
        ],
        "questions": [
          {
            "question_text": "A machine does $600\\text{ J}$ of work in $12\\text{ s}$. What is its power output in watts?",
            "question_type": "numerical",
            "correct_answer": "50",
            "accepted_answers": [
              "50",
              "50 W"
            ],
            "difficulty": "Easy",
            "hint": "$P = W / t$.",
            "explanation": "$P = 600 / 12 = 50\\text{ W}$.",
            "id": "seed-physics-work-energy-power-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "work-energy-power",
            "topic_name": "Work, Energy and Power",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 4
      },
      {
        "slug": "momentum-collisions",
        "chapter": "Mechanics",
        "topic_name": "Momentum and Collisions",
        "difficulty_level": "Medium",
        "summary": "Linear momentum $p = mv$, impulse $F\\Delta t$, and elastic vs inelastic collisions.",
        "explanation": "Total linear momentum of an isolated system is conserved in every collision, even when kinetic energy is transformed into heat or deformation (inelastic collisions).",
        "siUnits": [
          "Momentum ($p$): $\\text{kg}\\cdot\\text{m/s}$",
          "Impulse ($J$): $\\text{N}\\cdot\\text{s}$"
        ],
        "definitions": [
          "Impulse equals change in momentum: $J = F\\Delta t = \\Delta p$."
        ],
        "applications": [
          "Crumple zones extending collision time to reduce peak force",
          "Billiard ball collisions"
        ],
        "formulas": [
          "$p = mv$",
          "$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$"
        ],
        "examples": [
          {
            "title": "Inelastic collision",
            "problem": "A $2\\text{ kg}$ cart at $6\\text{ m/s}$ sticks to a stationary $4\\text{ kg}$ cart. Find their combined speed.",
            "steps": [
              "$2(6) + 0 = (2 + 4)v \\implies 12 = 6v \\implies v = 2\\text{ m/s}$."
            ],
            "answer": "$2\\text{ m/s}$"
          }
        ],
        "questions": [
          {
            "question_text": "What is the momentum (in $\\text{kg}\\cdot\\text{m/s}$) of a $3\\text{ kg}$ object moving at $8\\text{ m/s}$?",
            "question_type": "numerical",
            "correct_answer": "24",
            "accepted_answers": [
              "24"
            ],
            "difficulty": "Easy",
            "hint": "Multiply mass by velocity.",
            "explanation": "$p = 3 \\times 8 = 24\\text{ kg}\\cdot\\text{m/s}$.",
            "id": "seed-physics-momentum-collisions-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "momentum-collisions",
            "topic_name": "Momentum and Collisions",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 5
      },
      {
        "slug": "circular-motion",
        "chapter": "Mechanics",
        "topic_name": "Circular Motion",
        "difficulty_level": "Medium",
        "summary": "Angular speed, centripetal acceleration, and centripetal force.",
        "explanation": "An object moving in a circle at constant speed is still accelerating because its velocity direction changes continuously toward the centre of the circle.",
        "siUnits": [
          "Angular speed ($\\omega$): $\\text{rad/s}$",
          "Centripetal acceleration ($a_c$): $\\text{m/s}^2$"
        ],
        "definitions": [
          "Centripetal force is not a new force; it is the net inward force (tension, gravity, or friction)."
        ],
        "applications": [
          "Banked highway curves",
          "Planetary orbits and centrifuges"
        ],
        "formulas": [
          "$a_c = \\frac{v^2}{r} = \\omega^2 r$",
          "$F_c = \\frac{mv^2}{r}$"
        ],
        "examples": [
          {
            "title": "Centripetal force",
            "problem": "A $2\\text{ kg}$ ball swings in a circle of radius $2\\text{ m}$ at $4\\text{ m/s}$. Find $F_c$.",
            "steps": [
              "$F_c = \\frac{2 \\times 4^2}{2} = 16\\text{ N}$."
            ],
            "answer": "$16\\text{ N}$"
          }
        ],
        "questions": [
          {
            "question_text": "An object moves at $6\\text{ m/s}$ in a circle of radius $3\\text{ m}$. Find its centripetal acceleration in $\\text{m/s}^2$.",
            "question_type": "numerical",
            "correct_answer": "12",
            "accepted_answers": [
              "12"
            ],
            "difficulty": "Easy",
            "hint": "Use $a_c = v^2 / r$.",
            "explanation": "$a_c = 36 / 3 = 12\\text{ m/s}^2$.",
            "id": "seed-physics-circular-motion-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "circular-motion",
            "topic_name": "Circular Motion",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 6
      },
      {
        "slug": "gravitation",
        "chapter": "Mechanics",
        "topic_name": "Gravitation",
        "difficulty_level": "Hard",
        "summary": "Newton's universal law of gravitation, gravitational field strength, and orbital speed.",
        "explanation": "Every two masses attract each other with a force proportional to the product of their masses and inversely proportional to the square of their separation.",
        "siUnits": [
          "Universal gravitational constant ($G$): $6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$"
        ],
        "definitions": [
          "Inverse-square law: doubling distance reduces gravitational force to one-quarter."
        ],
        "applications": [
          "GPS satellite orbits",
          "Tidal forces"
        ],
        "formulas": [
          "$F = \\frac{GMm}{r^2}$",
          "$g = \\frac{GM}{r^2}$"
        ],
        "examples": [
          {
            "title": "Inverse square scaling",
            "problem": "If the distance between two planets doubles, by what factor does the gravitational force change?",
            "steps": [
              "$F \\propto 1/r^2 \\implies (1/2)^2 = 1/4$."
            ],
            "answer": "$1/4$ (one quarter)"
          }
        ],
        "questions": [
          {
            "question_text": "If the distance between two masses is tripled, the gravitational force becomes what fraction of its original value?",
            "question_type": "mcq",
            "options": [
              "1/9",
              "1/3",
              "3",
              "1/6"
            ],
            "correct_answer": "1/9",
            "difficulty": "Easy",
            "hint": "Force varies as $1/r^2$.",
            "explanation": "$1 / 3^2 = 1/9$.",
            "id": "seed-physics-gravitation-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "gravitation",
            "topic_name": "Gravitation",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 7
      },
      {
        "slug": "simple-harmonic-motion",
        "chapter": "Waves and Oscillations",
        "topic_name": "Simple Harmonic Motion",
        "difficulty_level": "Medium",
        "summary": "Restoring force, period, frequency, mass-spring systems, and simple pendulums.",
        "visualKey": "wave",
        "explanation": "Simple harmonic motion (SHM) occurs when the restoring force and acceleration are proportional to displacement from equilibrium and directed back toward equilibrium.",
        "siUnits": [
          "Period ($T$): $\\text{s}$",
          "Frequency ($f$): hertz ($\\text{Hz} = \\text{s}^{-1}$)",
          "Spring constant ($k$): $\\text{N/m}$"
        ],
        "definitions": [
          "Frequency and period are reciprocals: $f = 1/T$."
        ],
        "applications": [
          "Pendulum clocks",
          "Shock absorbers and quartz crystal oscillators"
        ],
        "formulas": [
          "$T = 2\\pi\\sqrt{\\frac{m}{k}}$",
          "$T = 2\\pi\\sqrt{\\frac{L}{g}}$",
          "$a = -\\omega^2 x$"
        ],
        "examples": [
          {
            "title": "Period and frequency",
            "problem": "A pendulum completes 20 oscillations in $10\\text{ s}$. Find its frequency.",
            "steps": [
              "$f = 20 / 10 = 2\\text{ Hz}$."
            ],
            "answer": "$2\\text{ Hz}$"
          }
        ],
        "questions": [
          {
            "question_text": "An oscillator has a period of $0.25\\text{ s}$. What is its frequency in Hz?",
            "question_type": "numerical",
            "correct_answer": "4",
            "accepted_answers": [
              "4",
              "4 Hz"
            ],
            "difficulty": "Easy",
            "hint": "$f = 1 / T$.",
            "explanation": "$f = 1 / 0.25 = 4\\text{ Hz}$.",
            "id": "seed-physics-simple-harmonic-motion-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "simple-harmonic-motion",
            "topic_name": "Simple Harmonic Motion",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 8
      },
      {
        "slug": "wave-motion",
        "chapter": "Waves and Oscillations",
        "topic_name": "Wave Motion",
        "difficulty_level": "Easy",
        "summary": "Transverse vs longitudinal waves, wavelength, amplitude, and the wave equation $v = f\\lambda$.",
        "visualKey": "wave",
        "explanation": "Waves transfer energy through oscillations without net transport of matter. Wave speed depends on the medium, while frequency is set by the source.",
        "siUnits": [
          "Wavelength ($\\lambda$): $\\text{m}$",
          "Wave speed ($v$): $\\text{m/s}$"
        ],
        "definitions": [
          "Transverse waves oscillate perpendicular to propagation; longitudinal waves oscillate parallel."
        ],
        "applications": [
          "Wi-Fi and radio communication",
          "Seismic wave imaging"
        ],
        "formulas": [
          "$v = f\\lambda$",
          "$T = \\frac{1}{f}$"
        ],
        "examples": [
          {
            "title": "Using the wave equation",
            "problem": "A wave of frequency $50\\text{ Hz}$ has wavelength $3\\text{ m}$. Find its speed.",
            "steps": [
              "$v = 50 \\times 3 = 150\\text{ m/s}$."
            ],
            "answer": "$150\\text{ m/s}$"
          }
        ],
        "questions": [
          {
            "question_text": "A wave travels at $340\\text{ m/s}$ with a frequency of $170\\text{ Hz}$. Calculate its wavelength in metres.",
            "question_type": "numerical",
            "correct_answer": "2",
            "accepted_answers": [
              "2",
              "2 m"
            ],
            "difficulty": "Easy",
            "hint": "Use $\\lambda = v / f$.",
            "explanation": "$\\lambda = 340 / 170 = 2\\text{ m}$.",
            "id": "seed-physics-wave-motion-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "wave-motion",
            "topic_name": "Wave Motion",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 9
      },
      {
        "slug": "sound-waves",
        "chapter": "Waves and Oscillations",
        "topic_name": "Sound Waves",
        "difficulty_level": "Medium",
        "summary": "Longitudinal compression waves, pitch, loudness, echoes, and the Doppler effect.",
        "explanation": "Sound is a mechanical longitudinal wave requiring a material medium. Pitch corresponds to frequency, while loudness depends on amplitude and intensity.",
        "siUnits": [
          "Sound level: decibel ($\\text{dB}$)",
          "Speed in air ($20^\\circ\\text{C}$): $\\approx 343\\text{ m/s}$"
        ],
        "definitions": [
          "Audible human hearing spans roughly $20\\text{ Hz}$ to $20\\,000\\text{ Hz}$."
        ],
        "applications": [
          "Ultrasound medical imaging",
          "Sonar depth measurement"
        ],
        "formulas": [
          "Echo distance: $d = \\frac{v t}{2}$"
        ],
        "examples": [
          {
            "title": "Echo distance",
            "problem": "An echo returns in $2\\text{ s}$ when speed of sound is $340\\text{ m/s}$. How far away is the cliff?",
            "steps": [
              "$d = (340 \\times 2)/2 = 340\\text{ m}$."
            ],
            "answer": "$340\\text{ m}$"
          }
        ],
        "questions": [
          {
            "question_text": "Which property of a sound wave determines its pitch?",
            "question_type": "mcq",
            "options": [
              "Frequency",
              "Amplitude",
              "Phase",
              "Medium density"
            ],
            "correct_answer": "Frequency",
            "difficulty": "Easy",
            "hint": "Higher pitch means more oscillations per second.",
            "explanation": "Frequency determines pitch; amplitude determines loudness.",
            "id": "seed-physics-sound-waves-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "sound-waves",
            "topic_name": "Sound Waves",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 10
      },
      {
        "slug": "temperature-and-heat",
        "chapter": "Thermodynamics",
        "topic_name": "Temperature and Heat",
        "difficulty_level": "Easy",
        "summary": "Kelvin and Celsius scales, specific heat capacity $Q = mc\\Delta T$, and latent heat.",
        "explanation": "Temperature measures average molecular kinetic energy, whereas heat is thermal energy transferred due to a temperature difference.",
        "siUnits": [
          "Temperature ($T$): kelvin ($\\text{K}$)",
          "Specific heat ($c$): $\\text{J}/(\\text{kg}\\cdot\\text{K})$"
        ],
        "definitions": [
          "$T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$."
        ],
        "applications": [
          "Cooling systems and calorimetry",
          "Coastal climate moderation by water's high specific heat"
        ],
        "formulas": [
          "$Q = mc\\Delta T$",
          "$Q = mL$"
        ],
        "examples": [
          {
            "title": "Heating water",
            "problem": "How much heat warms $2\\text{ kg}$ of water ($c = 4200\\text{ J/kg}\\cdot\\text{K}$) by $5\\text{ K}$?",
            "steps": [
              "$Q = 2 \\times 4200 \\times 5 = 42\\,000\\text{ J}$."
            ],
            "answer": "$42\\,000\\text{ J}$"
          }
        ],
        "questions": [
          {
            "question_text": "Convert $27^\\circ\\text{C}$ to Kelvin (use $+273$).",
            "question_type": "numerical",
            "correct_answer": "300",
            "accepted_answers": [
              "300",
              "300 K"
            ],
            "difficulty": "Easy",
            "hint": "Add 273 to the Celsius temperature.",
            "explanation": "$27 + 273 = 300\\text{ K}$.",
            "id": "seed-physics-temperature-and-heat-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "temperature-and-heat",
            "topic_name": "Temperature and Heat",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 11
      },
      {
        "slug": "laws-of-thermodynamics",
        "chapter": "Thermodynamics",
        "topic_name": "Laws of Thermodynamics",
        "difficulty_level": "Medium",
        "summary": "Internal energy, First Law $\\Delta U = Q - W$, entropy, and heat engine efficiency.",
        "explanation": "The First Law expresses energy conservation for thermal systems. The Second Law states that heat flows spontaneously from hotter to colder bodies and no heat engine can achieve 100% efficiency.",
        "siUnits": [
          "Internal energy ($U$), Heat ($Q$), Work ($W$): $\\text{J}$"
        ],
        "definitions": [
          "Isothermal means constant temperature ($\\Delta U = 0$ for ideal gas); adiabatic means $Q = 0$."
        ],
        "applications": [
          "Internal combustion engines",
          "Refrigerators and heat pumps"
        ],
        "formulas": [
          "$\\Delta U = Q - W$ (work done BY gas)",
          "Carnot efficiency: $\\eta = 1 - \\frac{T_C}{T_H}$"
        ],
        "examples": [
          {
            "title": "First law calculation",
            "problem": "A gas absorbs $500\\text{ J}$ of heat and does $200\\text{ J}$ of work. Find $\\Delta U$.",
            "steps": [
              "$\\Delta U = 500 - 200 = 300\\text{ J}$."
            ],
            "answer": "$300\\text{ J}$"
          }
        ],
        "questions": [
          {
            "question_text": "A system absorbs $400\\text{ J}$ of heat and does $150\\text{ J}$ of work on its surroundings. What is the change in internal energy $\\Delta U$ in joules?",
            "question_type": "numerical",
            "correct_answer": "250",
            "accepted_answers": [
              "250",
              "250 J"
            ],
            "difficulty": "Easy",
            "hint": "Use $\\Delta U = Q - W$.",
            "explanation": "$\\Delta U = 400 - 150 = 250\\text{ J}$.",
            "id": "seed-physics-laws-of-thermodynamics-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "laws-of-thermodynamics",
            "topic_name": "Laws of Thermodynamics",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 12
      },
      {
        "slug": "kinetic-theory",
        "chapter": "Thermodynamics",
        "topic_name": "Kinetic Theory",
        "difficulty_level": "Medium",
        "summary": "Ideal gas law $PV = nRT$, gas pressure from molecular collisions, and rms speed.",
        "explanation": "Kinetic theory models gases as large numbers of tiny particles in constant random elastic collisions. Pressure arises from momentum transfer on container walls.",
        "siUnits": [
          "Pressure ($P$): pascal ($\\text{Pa}$)",
          "Volume ($V$): $\\text{m}^3$",
          "Amount ($n$): $\\text{mol}$"
        ],
        "definitions": [
          "Absolute temperature $T$ is directly proportional to average translational kinetic energy."
        ],
        "applications": [
          "Tyre pressure changes with temperature",
          "Weather balloons"
        ],
        "formulas": [
          "$PV = nRT$",
          "$KE_{avg} = \\frac{3}{2} k_B T$"
        ],
        "examples": [
          {
            "title": "Boyle's Law",
            "problem": "At constant temperature, if gas volume halves, what happens to pressure?",
            "steps": [
              "$P_1 V_1 = P_2 V_2 \\implies P_2 = 2 P_1$."
            ],
            "answer": "Doubles"
          }
        ],
        "questions": [
          {
            "question_text": "At constant temperature, if the volume of an ideal gas is doubled, its pressure:",
            "question_type": "mcq",
            "options": [
              "Halves",
              "Doubles",
              "Stays the same",
              "Quadruples"
            ],
            "correct_answer": "Halves",
            "difficulty": "Easy",
            "hint": "Boyle's law states $P \\propto 1/V$.",
            "explanation": "Since $PV$ is constant at fixed $n$ and $T$, doubling $V$ halves $P$.",
            "id": "seed-physics-kinetic-theory-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "kinetic-theory",
            "topic_name": "Kinetic Theory",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 13
      },
      {
        "slug": "electric-charges-fields",
        "chapter": "Electricity and Magnetism",
        "topic_name": "Electric Charges and Fields",
        "difficulty_level": "Medium",
        "summary": "Coulomb's law, electric field lines, and field strength $E = F/q$.",
        "explanation": "Like charges repel and opposite charges attract. An electric field represents the force per unit positive test charge at a point in space.",
        "siUnits": [
          "Charge ($q$): coulomb ($\\text{C}$)",
          "Electric field ($E$): $\\text{N/C}$ or $\\text{V/m}$"
        ],
        "definitions": [
          "Field lines point away from positive charges and toward negative charges."
        ],
        "applications": [
          "Electrostatic precipitators",
          "Laser printers and touchscreens"
        ],
        "formulas": [
          "$F = \\frac{k |q_1 q_2|}{r^2}$ ($k \\approx 8.99 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$)",
          "$E = \\frac{F}{q}$"
        ],
        "examples": [
          {
            "title": "Force in an electric field",
            "problem": "A $2\\text{ C}$ charge sits in a $5\\text{ N/C}$ field. Find the force.",
            "steps": [
              "$F = qE = 2 \\times 5 = 10\\text{ N}$."
            ],
            "answer": "$10\\text{ N}$"
          }
        ],
        "questions": [
          {
            "question_text": "A charge of $3\\text{ C}$ experiences a force of $18\\text{ N}$. What is the electric field strength in $\\text{N/C}$?",
            "question_type": "numerical",
            "correct_answer": "6",
            "accepted_answers": [
              "6"
            ],
            "difficulty": "Easy",
            "hint": "$E = F / q$.",
            "explanation": "$E = 18 / 3 = 6\\text{ N/C}$.",
            "id": "seed-physics-electric-charges-fields-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "electric-charges-fields",
            "topic_name": "Electric Charges and Fields",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 14
      },
      {
        "slug": "electric-potential",
        "chapter": "Electricity and Magnetism",
        "topic_name": "Electric Potential",
        "difficulty_level": "Medium",
        "summary": "Potential difference (voltage), electric potential energy, and capacitance.",
        "explanation": "Electric potential is the electric potential energy per unit charge. Potential difference (voltage) drives electric current around a circuit.",
        "siUnits": [
          "Electric potential ($V$): volt ($\\text{V} = \\text{J/C}$)"
        ],
        "definitions": [
          "1 volt equals 1 joule of energy transferred per coulomb of charge."
        ],
        "applications": [
          "Batteries and defibrillator capacitors"
        ],
        "formulas": [
          "$V = \\frac{W}{q}$",
          "$C = \\frac{Q}{V}$"
        ],
        "examples": [
          {
            "title": "Energy transferred by a battery",
            "problem": "How much work does a $12\\text{ V}$ battery do moving $3\\text{ C}$ of charge?",
            "steps": [
              "$W = qV = 3 \\times 12 = 36\\text{ J}$."
            ],
            "answer": "$36\\text{ J}$"
          }
        ],
        "questions": [
          {
            "question_text": "How much energy (in joules) is transferred when $4\\text{ C}$ of charge moves across a potential difference of $9\\text{ V}$?",
            "question_type": "numerical",
            "correct_answer": "36",
            "accepted_answers": [
              "36",
              "36 J"
            ],
            "difficulty": "Easy",
            "hint": "Use $W = qV$.",
            "explanation": "$W = 4 \\times 9 = 36\\text{ J}$.",
            "id": "seed-physics-electric-potential-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "electric-potential",
            "topic_name": "Electric Potential",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 15
      },
      {
        "slug": "current-electricity",
        "chapter": "Electricity and Magnetism",
        "topic_name": "Current Electricity",
        "difficulty_level": "Easy",
        "summary": "Ohm's law $V = IR$, series and parallel resistors, and electrical power.",
        "visualKey": "circuit",
        "explanation": "Electric current is the rate of flow of charge ($I = Q/t$). In series circuits, current is identical everywhere and resistances add; in parallel circuits, voltage is identical across branches.",
        "siUnits": [
          "Current ($I$): ampere ($\\text{A}$)",
          "Resistance ($R$): ohm ($\\Omega$)"
        ],
        "definitions": [
          "Series: $R_{eq} = R_1 + R_2$. Parallel: $\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2}$."
        ],
        "applications": [
          "Household parallel wiring",
          "LED current-limiting resistors"
        ],
        "formulas": [
          "$V = IR$",
          "$P = VI = I^2R = \\frac{V^2}{R}$"
        ],
        "examples": [
          {
            "title": "Ohm's law",
            "problem": "A $12\\text{ V}$ battery connects across a $4\\,\\Omega$ resistor. Find the current.",
            "steps": [
              "$I = V/R = 12/4 = 3\\text{ A}$."
            ],
            "answer": "$3\\text{ A}$"
          }
        ],
        "questions": [
          {
            "question_text": "Two resistors of $6\\,\\Omega$ and $3\\,\\Omega$ are connected in parallel. What is their equivalent resistance in ohms?",
            "question_type": "numerical",
            "correct_answer": "2",
            "accepted_answers": [
              "2"
            ],
            "difficulty": "Medium",
            "hint": "$\\frac{1}{R_{eq}} = \\frac{1}{6} + \\frac{1}{3}$.",
            "explanation": "$\\frac{1}{6} + \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}$, so $R_{eq} = 2\\,\\Omega$.",
            "id": "seed-physics-current-electricity-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "current-electricity",
            "topic_name": "Current Electricity",
            "source": "seed"
          },
          {
            "question_text": "A current of $2\\text{ A}$ flows through a $5\\,\\Omega$ resistor. What is the voltage drop across it in volts?",
            "question_type": "numerical",
            "correct_answer": "10",
            "accepted_answers": [
              "10",
              "10 V"
            ],
            "difficulty": "Easy",
            "hint": "Use $V = IR$.",
            "explanation": "$V = 2 \\times 5 = 10\\text{ V}$.",
            "id": "seed-physics-current-electricity-2",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "current-electricity",
            "topic_name": "Current Electricity",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 16
      },
      {
        "slug": "magnetic-effects",
        "chapter": "Electricity and Magnetism",
        "topic_name": "Magnetic Effects of Current",
        "difficulty_level": "Medium",
        "summary": "Magnetic fields around wires, Lorentz force $F = qvB\\sin\\theta$, and electric motors.",
        "explanation": "Moving charges and electric currents create magnetic fields. A current-carrying conductor in an external magnetic field experiences a perpendicular force.",
        "siUnits": [
          "Magnetic flux density ($B$): tesla ($\\text{T}$)"
        ],
        "definitions": [
          "Right-hand grip rule predicts magnetic field direction around a straight wire."
        ],
        "applications": [
          "DC electric motors",
          "Loudspeakers and MRI magnets"
        ],
        "formulas": [
          "$F = BIL\\sin\\theta$",
          "$F = qvB\\sin\\theta$"
        ],
        "examples": [
          {
            "title": "Magnetic force on a wire",
            "problem": "A $0.5\\text{ m}$ wire carrying $4\\text{ A}$ sits perpendicular to a $0.3\\text{ T}$ field. Find the force.",
            "steps": [
              "$F = 0.3 \\times 4 \\times 0.5 = 0.6\\text{ N}$."
            ],
            "answer": "$0.6\\text{ N}$"
          }
        ],
        "questions": [
          {
            "question_text": "What is the SI unit of magnetic field strength $B$?",
            "question_type": "mcq",
            "options": [
              "Tesla (T)",
              "Weber (Wb)",
              "Volt (V)",
              "Henry (H)"
            ],
            "correct_answer": "Tesla (T)",
            "difficulty": "Easy",
            "hint": "Named after Nikola Tesla.",
            "explanation": "Magnetic flux density $B$ is measured in tesla ($\\text{T}$).",
            "id": "seed-physics-magnetic-effects-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "magnetic-effects",
            "topic_name": "Magnetic Effects of Current",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 17
      },
      {
        "slug": "electromagnetic-induction",
        "chapter": "Electricity and Magnetism",
        "topic_name": "Electromagnetic Induction",
        "difficulty_level": "Hard",
        "summary": "Magnetic flux, Faraday's law, Lenz's law, generators, and transformers.",
        "explanation": "Changing magnetic flux through a coil induces an electromotive force (EMF). Lenz's law guarantees the induced current opposes the flux change that created it.",
        "siUnits": [
          "Magnetic flux ($\\Phi$): weber ($\\text{Wb}$)",
          "Induced EMF ($\\mathcal{E}$): volt ($\\text{V}$)"
        ],
        "definitions": [
          "Transformers work only with alternating current (AC) because flux must change continuously."
        ],
        "applications": [
          "Power grid transformers",
          "Induction cooktops and generators"
        ],
        "formulas": [
          "$\\Phi = BA\\cos\\theta$",
          "$\\mathcal{E} = -N\\frac{\\Delta\\Phi}{\\Delta t}$",
          "$\\frac{V_p}{V_s} = \\frac{N_p}{N_s}$"
        ],
        "examples": [
          {
            "title": "Step-up transformer",
            "problem": "A transformer has 100 primary turns and 400 secondary turns. With $12\\text{ V}$ AC input, find secondary voltage.",
            "steps": [
              "$V_s = 12 \\times (400 / 100) = 48\\text{ V}$."
            ],
            "answer": "$48\\text{ V}$"
          }
        ],
        "questions": [
          {
            "question_text": "A transformer has 200 primary turns and 50 secondary turns. If the primary AC voltage is $240\\text{ V}$, what is the secondary voltage?",
            "question_type": "numerical",
            "correct_answer": "60",
            "accepted_answers": [
              "60",
              "60 V"
            ],
            "difficulty": "Medium",
            "hint": "$V_s / V_p = N_s / N_p$.",
            "explanation": "$V_s = 240 \\times (50 / 200) = 60\\text{ V}$.",
            "id": "seed-physics-electromagnetic-induction-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "electromagnetic-induction",
            "topic_name": "Electromagnetic Induction",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 18
      },
      {
        "slug": "reflection",
        "chapter": "Optics",
        "topic_name": "Reflection",
        "difficulty_level": "Easy",
        "summary": "Laws of reflection, plane mirrors, and spherical concave/convex mirrors.",
        "visualKey": "ray-diagram",
        "explanation": "When light hits a smooth surface, the angle of incidence equals the angle of reflection, both measured relative to the normal line.",
        "siUnits": [
          "Focal length ($f$): $\\text{m}$ or $\\text{cm}$"
        ],
        "definitions": [
          "Angles in optics are always measured from the normal, not the mirror surface."
        ],
        "applications": [
          "Car side mirrors (convex)",
          "Telescopes and makeup mirrors (concave)"
        ],
        "formulas": [
          "$\\theta_i = \\theta_r$",
          "$\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}$"
        ],
        "examples": [
          {
            "title": "Angle of reflection",
            "problem": "A ray hits a mirror at $35^\\circ$ to the normal. What is the angle of reflection?",
            "steps": [
              "$\\theta_r = \\theta_i = 35^\\circ$."
            ],
            "answer": "$35^\\circ$"
          }
        ],
        "questions": [
          {
            "question_text": "A light ray strikes a plane mirror at an angle of $28^\\circ$ to the normal. What is the angle of reflection in degrees?",
            "question_type": "numerical",
            "correct_answer": "28",
            "accepted_answers": [
              "28"
            ],
            "difficulty": "Easy",
            "hint": "Angle of incidence equals angle of reflection.",
            "explanation": "By the law of reflection, $\\theta_r = 28^\\circ$.",
            "id": "seed-physics-reflection-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "reflection",
            "topic_name": "Reflection",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 19
      },
      {
        "slug": "refraction",
        "chapter": "Optics",
        "topic_name": "Refraction",
        "difficulty_level": "Medium",
        "summary": "Refractive index, Snell's law, and total internal reflection.",
        "explanation": "Refraction is the bending of light as it passes between media of different optical density due to a change in light speed.",
        "siUnits": [
          "Refractive index ($n$): dimensionless"
        ],
        "definitions": [
          "Total internal reflection occurs only when light travels from a denser to a rarer medium above the critical angle."
        ],
        "applications": [
          "Fibre-optic internet cables",
          "Prisms and diamonds"
        ],
        "formulas": [
          "$n = \\frac{c}{v}$",
          "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$",
          "$\\sin\\theta_c = \\frac{n_2}{n_1}$"
        ],
        "examples": [
          {
            "title": "Speed of light in glass",
            "problem": "Find light speed in glass ($n = 1.5$, $c = 3 \\times 10^8\\text{ m/s}$).",
            "steps": [
              "$v = 3 \\times 10^8 / 1.5 = 2 \\times 10^8\\text{ m/s}$."
            ],
            "answer": "$2 \\times 10^8\\text{ m/s}$"
          }
        ],
        "questions": [
          {
            "question_text": "Light travels through water ($n = 1.33$). Compared to vacuum, light in water moves:",
            "question_type": "mcq",
            "options": [
              "Slower",
              "Faster",
              "At the same speed",
              "In a straight line without bending"
            ],
            "correct_answer": "Slower",
            "difficulty": "Easy",
            "hint": "$v = c / n$ where $n > 1$.",
            "explanation": "Since $n > 1$, light slows down inside optical media.",
            "id": "seed-physics-refraction-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "refraction",
            "topic_name": "Refraction",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 20
      },
      {
        "slug": "lenses",
        "chapter": "Optics",
        "topic_name": "Lenses",
        "difficulty_level": "Medium",
        "summary": "Converging and diverging lenses, thin-lens equation, magnification, and lens power.",
        "visualKey": "ray-diagram",
        "explanation": "Converging (convex) lenses focus parallel rays to a real focal point; diverging (concave) lenses spread rays outward from a virtual focal point.",
        "siUnits": [
          "Optical power ($P$): dioptre ($\\text{D} = \\text{m}^{-1}$)"
        ],
        "definitions": [
          "Real images can be projected onto a screen; virtual images cannot."
        ],
        "applications": [
          "Eyeglasses, cameras, and microscopes"
        ],
        "formulas": [
          "$\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}$",
          "$m = -\\frac{d_i}{d_o}$",
          "$P = \\frac{1}{f(\\text{m})}$"
        ],
        "examples": [
          {
            "title": "Lens power",
            "problem": "Find the power of a converging lens with focal length $0.25\\text{ m}$.",
            "steps": [
              "$P = 1 / 0.25 = +4\\text{ D}$."
            ],
            "answer": "$+4\\text{ D}$"
          }
        ],
        "questions": [
          {
            "question_text": "An object is placed $30\\text{ cm}$ from a converging lens of focal length $10\\text{ cm}$. What is the image distance $d_i$ in cm?",
            "question_type": "numerical",
            "correct_answer": "15",
            "accepted_answers": [
              "15",
              "15 cm"
            ],
            "difficulty": "Medium",
            "hint": "Use $\\frac{1}{d_i} = \\frac{1}{f} - \\frac{1}{d_o}$.",
            "explanation": "$\\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30} = \\frac{1}{15} \\implies d_i = 15\\text{ cm}$.",
            "id": "seed-physics-lenses-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "lenses",
            "topic_name": "Lenses",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 21
      },
      {
        "slug": "wave-optics",
        "chapter": "Optics",
        "topic_name": "Wave Optics",
        "difficulty_level": "Hard",
        "summary": "Interference, Young's double-slit experiment, and diffraction.",
        "explanation": "Wave optics explains phenomena where light behaves as a wave rather than straight rays—producing bright constructive interference fringes and dark destructive fringes.",
        "siUnits": [
          "Fringe spacing ($\\Delta y$): $\\text{m}$"
        ],
        "definitions": [
          "Constructive interference occurs when path difference is an integer multiple of wavelength ($m\\lambda$)."
        ],
        "applications": [
          "Anti-reflective coatings on lenses",
          "Diffraction gratings in spectroscopy"
        ],
        "formulas": [
          "$\\Delta y = \\frac{\\lambda D}{d}$",
          "$d\\sin\\theta = m\\lambda$"
        ],
        "examples": [
          {
            "title": "Path difference",
            "problem": "What path difference produces the first-order bright fringe?",
            "steps": [
              "$m = 1 \\implies \\Delta = 1\\lambda$."
            ],
            "answer": "$\\lambda$"
          }
        ],
        "questions": [
          {
            "question_text": "In Young's double-slit experiment, constructive interference occurs when the path difference between two coherent waves is:",
            "question_type": "mcq",
            "options": [
              "An integer multiple of λ",
              "An odd half-integer multiple of λ",
              "Zero only",
              "Independent of wavelength"
            ],
            "correct_answer": "An integer multiple of λ",
            "difficulty": "Medium",
            "hint": "Crests align with crests when path difference is $0, \\lambda, 2\\lambda, \\dots$",
            "explanation": "Path difference $\\Delta L = m\\lambda$ ($m = 0, 1, 2, \\dots$) gives constructive interference.",
            "id": "seed-physics-wave-optics-1",
            "subject_slug": "physics",
            "subject_name": "Physics",
            "topic_slug": "wave-optics",
            "topic_name": "Wave Optics",
            "source": "seed"
          }
        ],
        "subject_slug": "physics",
        "subject_name": "Physics",
        "sort_order": 22
      }
    ],
    "german": [
      {
        "slug": "a1-greetings-introductions",
        "chapter": "A1 Vocabulary",
        "cefr_level": "A1",
        "topic_name": "Greetings & Introducing Yourself",
        "difficulty_level": "Easy",
        "summary": "Polite and informal greetings, saying your name, origin, and asking how someone is.",
        "explanation": "In German, greetings vary by time of day and formality. Use \"du\" with friends, family, and peers, and \"Sie\" (always capitalised) with teachers, strangers, or in formal situations.",
        "vocabulary": [
          {
            "word": "Guten Morgen",
            "article": "",
            "plural": "-",
            "english": "Good morning",
            "phonetic": "GOO-ten MOR-gen",
            "example": "Guten Morgen, Frau Müller!"
          },
          {
            "word": "Hallo",
            "article": "",
            "plural": "-",
            "english": "Hello / Hi",
            "phonetic": "HAH-loh",
            "example": "Hallo! Wie geht es dir?"
          },
          {
            "word": "Tschüss",
            "article": "",
            "plural": "-",
            "english": "Bye (informal)",
            "phonetic": "chooss",
            "example": "Tschüss, bis morgen!"
          },
          {
            "word": "Auf Wiedersehen",
            "article": "",
            "plural": "-",
            "english": "Goodbye (formal)",
            "phonetic": "owf VEE-der-zay-en",
            "example": "Auf Wiedersehen, Herr Weber!"
          },
          {
            "word": "der Name",
            "article": "der",
            "plural": "die Namen",
            "english": "name",
            "phonetic": "dare NAH-meh",
            "example": "Mein Name ist Lukas."
          },
          {
            "word": "Danke",
            "article": "",
            "plural": "-",
            "english": "Thank you",
            "phonetic": "DAHN-keh",
            "example": "Danke schön, mir geht es gut!"
          }
        ],
        "grammarPoints": [
          "Ich heiße ... (My name is ...)",
          "Ich komme aus ... (I come from ...)",
          "Wie geht es Ihnen? (formal) vs Wie geht es dir? (informal)"
        ],
        "readingPassage": {
          "title": "Am ersten Schultag (On the first school day)",
          "german": "Hallo! Ich heiße Mia und bin sechzehn Jahre alt. Ich komme aus Österreich, aber ich wohne jetzt in Berlin. Mein Freund heißt Jonas. Wir lernen zusammen Mathematik und Deutsch.",
          "englishHint": "Focus on name, age, origin, and current city.",
          "questions": [
            {
              "q": "Wie heißt das Mädchen?",
              "a": "Mia"
            },
            {
              "q": "Wo wohnt Mia jetzt?",
              "a": "In Berlin"
            }
          ]
        },
        "questions": [
          {
            "question_text": "How do you politely ask an adult teacher \"How are you?\" in German?",
            "question_type": "mcq",
            "options": [
              "Wie geht es Ihnen?",
              "Wie geht es dir?",
              "Woher kommst du?",
              "Wie heißt du?"
            ],
            "correct_answer": "Wie geht es Ihnen?",
            "difficulty": "Easy",
            "hint": "Use the formal pronoun \"Sie\" in its dative form \"Ihnen\".",
            "explanation": "\"Wie geht es Ihnen?\" is the formal equivalent of \"Wie geht es dir?\".",
            "id": "seed-german-a1-greetings-introductions-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-greetings-introductions",
            "topic_name": "Greetings & Introducing Yourself",
            "source": "seed"
          },
          {
            "question_text": "Complete the sentence: \"Ich ___ aus Deutschland.\" (I come from Germany)",
            "question_type": "text",
            "correct_answer": "komme",
            "accepted_answers": [
              "komme"
            ],
            "difficulty": "Easy",
            "hint": "Conjugate \"kommen\" for \"ich\" (drop -en, add -e).",
            "explanation": "With \"ich\", regular verbs take the -e ending: \"ich komme\".",
            "id": "seed-german-a1-greetings-introductions-2",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-greetings-introductions",
            "topic_name": "Greetings & Introducing Yourself",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 1
      },
      {
        "slug": "a1-numbers-days-family",
        "chapter": "A1 Vocabulary",
        "cefr_level": "A1",
        "topic_name": "Numbers, Days & Family",
        "difficulty_level": "Easy",
        "summary": "Counting 0–100, days of the week, months, and talking about family members.",
        "explanation": "German compound numbers from 21–99 reverse the English order: 24 is \"vierundzwanzig\" (four-and-twenty). Days of the week and months are always masculine (\"der Montag\", \"der Januar\").",
        "vocabulary": [
          {
            "word": "der Montag",
            "article": "der",
            "plural": "die Montage",
            "english": "Monday",
            "phonetic": "dare MOHN-tahk",
            "example": "Am Montag habe ich Physik."
          },
          {
            "word": "der Monat",
            "article": "der",
            "plural": "die Monate",
            "english": "month",
            "phonetic": "dare MOH-naht",
            "example": "Ein Jahr hat zwölf Monate."
          },
          {
            "word": "die Familie",
            "article": "die",
            "plural": "die Familien",
            "english": "family",
            "phonetic": "dee fah-MEE-lee-eh",
            "example": "Meine Familie ist sehr groß."
          },
          {
            "word": "der Bruder",
            "article": "der",
            "plural": "die Brüder",
            "english": "brother",
            "phonetic": "dare BROO-der",
            "example": "Mein Bruder spielt Fußball."
          },
          {
            "word": "die Schwester",
            "article": "die",
            "plural": "die Schwestern",
            "english": "sister",
            "phonetic": "dee SHVES-ter",
            "example": "Meine Schwester lernt Deutsch."
          },
          {
            "word": "die Eltern",
            "article": "die",
            "plural": "(plural only)",
            "english": "parents",
            "phonetic": "dee EL-tern",
            "example": "Meine Eltern wohnen in Hamburg."
          }
        ],
        "grammarPoints": [
          "Use \"am\" + day for \"on Monday\": am Montag.",
          "Use \"im\" + month for \"in May\": im Mai."
        ],
        "readingPassage": {
          "title": "Meine Familie",
          "german": "Ich habe eine kleine Familie. Mein Vater heißt Thomas und meine Mutter heißt Anna. Ich habe einen Bruder, er ist vierzehn Jahre alt. Am Samstag essen wir immer zusammen.",
          "questions": [
            {
              "q": "Wie alt ist der Bruder?",
              "a": "Vierzehn (14)"
            }
          ]
        },
        "questions": [
          {
            "question_text": "Which German word means \"25\"?",
            "question_type": "mcq",
            "options": [
              "fünfundzwanzig",
              "zwanzigfünf",
              "fünfzig",
              "fünfzehn"
            ],
            "correct_answer": "fünfundzwanzig",
            "difficulty": "Easy",
            "hint": "German says \"five-and-twenty\".",
            "explanation": "5 (fünf) + und + 20 (zwanzig) = fünfundzwanzig.",
            "id": "seed-german-a1-numbers-days-family-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-numbers-days-family",
            "topic_name": "Numbers, Days & Family",
            "source": "seed"
          },
          {
            "question_text": "Which article belongs to \"Bruder\" (brother) in the nominative?",
            "question_type": "mcq",
            "options": [
              "der",
              "die",
              "das",
              "den"
            ],
            "correct_answer": "der",
            "difficulty": "Easy",
            "hint": "Brother is masculine.",
            "explanation": "Masculine nouns take \"der\" in the nominative: der Bruder.",
            "id": "seed-german-a1-numbers-days-family-2",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-numbers-days-family",
            "topic_name": "Numbers, Days & Family",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 2
      },
      {
        "slug": "a1-food-shopping",
        "chapter": "A1 Vocabulary",
        "cefr_level": "A1",
        "topic_name": "Food, Drinks & Shopping",
        "difficulty_level": "Easy",
        "summary": "Ordering food, supermarket items, prices, and polite requests with \"ich möchte\".",
        "explanation": "When ordering in a café or buying items in a shop, \"Ich möchte ...\" (I would like) + accusative is polite and natural. Remember that masculine nouns change \"der/ein\" to \"den/einen\" as direct objects!",
        "vocabulary": [
          {
            "word": "das Brot",
            "article": "das",
            "plural": "die Brote",
            "english": "bread",
            "phonetic": "dahs broht",
            "example": "Ich kaufe ein frisches Brot."
          },
          {
            "word": "der Apfel",
            "article": "der",
            "plural": "die Äpfel",
            "english": "apple",
            "phonetic": "dare AHP-fel",
            "example": "Ich esse einen Apfel."
          },
          {
            "word": "das Wasser",
            "article": "das",
            "plural": "die Wässer",
            "english": "water",
            "phonetic": "dahs VAH-ser",
            "example": "Ich möchte ein Glas Wasser, bitte."
          },
          {
            "word": "der Kaffee",
            "article": "der",
            "plural": "die Kaffees",
            "english": "coffee",
            "phonetic": "dare KAH-feh",
            "example": "Trinkst du einen Kaffee?"
          },
          {
            "word": "die Rechnung",
            "article": "die",
            "plural": "die Rechnungen",
            "english": "bill / receipt",
            "phonetic": "dee REKH-noong",
            "example": "Die Rechnung, bitte!"
          },
          {
            "word": "kosten",
            "article": "",
            "plural": "-",
            "english": "to cost",
            "phonetic": "KOS-ten",
            "example": "Wie viel kostet das Buch?"
          }
        ],
        "grammarPoints": [
          "Ich möchte einen Kaffee (masculine accusative: einen).",
          "Wie viel kostet ...? / Was kostet ...?"
        ],
        "questions": [
          {
            "question_text": "Fill in the correct article: \"Ich möchte ___ Apfel, bitte.\" (der Apfel)",
            "question_type": "mcq",
            "options": [
              "einen",
              "ein",
              "eine",
              "der"
            ],
            "correct_answer": "einen",
            "difficulty": "Medium",
            "hint": "\"möchte\" takes a direct object (accusative), and Apfel is masculine.",
            "explanation": "Masculine indefinite article changes from \"ein\" (nominative) to \"einen\" in the accusative.",
            "id": "seed-german-a1-food-shopping-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-food-shopping",
            "topic_name": "Food, Drinks & Shopping",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 3
      },
      {
        "slug": "a1-places-daily-routine",
        "chapter": "A1 Vocabulary",
        "cefr_level": "A1",
        "topic_name": "Places, Directions & Daily Routines",
        "difficulty_level": "Easy",
        "summary": "Town places, left/right directions, telling time, and everyday verbs.",
        "explanation": "To describe daily schedules, place the time expression early or right after the conjugated verb, which always sits in position 2 in standard statements.",
        "vocabulary": [
          {
            "word": "der Bahnhof",
            "article": "der",
            "plural": "die Bahnhöfe",
            "english": "train station",
            "phonetic": "dare BAHN-hohf",
            "example": "Wo ist der Bahnhof?"
          },
          {
            "word": "die Schule",
            "article": "die",
            "plural": "die Schulen",
            "english": "school",
            "phonetic": "dee SHOO-leh",
            "example": "Ich gehe um acht Uhr in die Schule."
          },
          {
            "word": "links / rechts",
            "article": "",
            "plural": "-",
            "english": "left / right",
            "phonetic": "links / rekhts",
            "example": "Gehen Sie hier links!"
          },
          {
            "word": "aufstehen",
            "article": "",
            "plural": "-",
            "english": "to get up (separable)",
            "phonetic": "OWF-shtay-en",
            "example": "Ich stehe um sieben Uhr auf."
          },
          {
            "word": "frühstücken",
            "article": "",
            "plural": "-",
            "english": "to eat breakfast",
            "phonetic": "FRUEH-shtuek-en",
            "example": "Wir frühstücken um halb acht."
          }
        ],
        "grammarPoints": [
          "Time expressions with \"um\": um 8 Uhr (at 8 o'clock).",
          "Separable prefix goes to the end: Ich stehe um 7 Uhr auf."
        ],
        "questions": [
          {
            "question_text": "Translate \"at 7 o'clock\" into German.",
            "question_type": "mcq",
            "options": [
              "um sieben Uhr",
              "am sieben Uhr",
              "im sieben Uhr",
              "zu sieben Uhr"
            ],
            "correct_answer": "um sieben Uhr",
            "difficulty": "Easy",
            "hint": "Clock times use the preposition \"um\".",
            "explanation": "In German, clock times always take \"um\": um sieben Uhr.",
            "id": "seed-german-a1-places-daily-routine-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-places-daily-routine",
            "topic_name": "Places, Directions & Daily Routines",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 4
      },
      {
        "slug": "a1-pronouns-sein-haben",
        "chapter": "A1 Grammar",
        "cefr_level": "A1",
        "topic_name": "Personal Pronouns, Sein & Haben",
        "difficulty_level": "Easy",
        "summary": "Alphabet pronunciation, personal pronouns, and irregular conjugations of sein (to be) and haben (to have).",
        "explanation": "\"Sein\" (to be) and \"haben\" (to have) are the two most important German verbs. Both are irregular and must be memorised by heart because they also build past tenses later at A2.",
        "vocabulary": [
          {
            "word": "ich bin / habe",
            "article": "",
            "plural": "-",
            "english": "I am / have",
            "phonetic": "ikh bin / HAH-beh",
            "example": "Ich bin müde, aber ich habe Zeit."
          },
          {
            "word": "du bist / hast",
            "article": "",
            "plural": "-",
            "english": "you are / have",
            "phonetic": "doo bist / hahst",
            "example": "Du hast ein neues Heft."
          },
          {
            "word": "er/sie/es ist / hat",
            "article": "",
            "plural": "-",
            "english": "he/she/it is / has",
            "phonetic": "ist / haht",
            "example": "Sie ist sehr freundlich."
          },
          {
            "word": "wir sind / haben",
            "article": "",
            "plural": "-",
            "english": "we are / have",
            "phonetic": "veer zint / HAH-ben",
            "example": "Wir sind in der Klasse."
          }
        ],
        "grammarPoints": [
          "sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind",
          "haben: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben"
        ],
        "questions": [
          {
            "question_text": "Complete the sentence: \"Wir ___ viele Hausaufgaben.\" (haben)",
            "question_type": "text",
            "correct_answer": "haben",
            "accepted_answers": [
              "haben"
            ],
            "difficulty": "Easy",
            "hint": "Plural \"wir\" uses the infinitive form.",
            "explanation": "For \"wir\", the verb form is \"haben\": Wir haben viele Hausaufgaben.",
            "id": "seed-german-a1-pronouns-sein-haben-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-pronouns-sein-haben",
            "topic_name": "Personal Pronouns, Sein & Haben",
            "source": "seed"
          },
          {
            "question_text": "Choose the correct form of \"sein\": \"Ihr ___ sehr pünktlich.\"",
            "question_type": "mcq",
            "options": [
              "seid",
              "sind",
              "bist",
              "ist"
            ],
            "correct_answer": "seid",
            "difficulty": "Medium",
            "hint": "\"Ihr\" is informal plural \"you all\".",
            "explanation": "The conjugation for \"ihr\" is \"seid\": Ihr seid sehr pünktlich.",
            "id": "seed-german-a1-pronouns-sein-haben-2",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-pronouns-sein-haben",
            "topic_name": "Personal Pronouns, Sein & Haben",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 5
      },
      {
        "slug": "a1-regular-verbs-word-order",
        "chapter": "A1 Grammar",
        "cefr_level": "A1",
        "topic_name": "Regular Verbs & Basic Sentence Structure",
        "difficulty_level": "Easy",
        "summary": "Present tense endings (-e, -st, -t, -en, -t, -en) and the V2 rule.",
        "explanation": "German regular verbs drop \"-en\" from the infinitive to find the stem and attach personal endings. In declarative statements, the conjugated verb MUST be the second grammatical element (V2 rule).",
        "vocabulary": [
          {
            "word": "lernen",
            "article": "",
            "plural": "-",
            "english": "to learn / study",
            "phonetic": "LER-nen",
            "example": "Ich lerne jeden Tag Deutsch."
          },
          {
            "word": "wohnen",
            "article": "",
            "plural": "-",
            "english": "to live / reside",
            "phonetic": "VOH-nen",
            "example": "Wo wohnst du?"
          },
          {
            "word": "spielen",
            "article": "",
            "plural": "-",
            "english": "to play",
            "phonetic": "SHPEE-len",
            "example": "Er spielt Gitarre."
          }
        ],
        "grammarPoints": [
          "Endings: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en",
          "V2 rule: Heute lerne ich Deutsch (Verb \"lerne\" stays in position 2!)."
        ],
        "questions": [
          {
            "question_text": "Which sentence follows correct German V2 word order?",
            "question_type": "mcq",
            "options": [
              "Heute spiele ich Tennis.",
              "Heute ich spiele Tennis.",
              "Ich heute spiele Tennis.",
              "Spiele heute ich Tennis."
            ],
            "correct_answer": "Heute spiele ich Tennis.",
            "difficulty": "Medium",
            "hint": "The conjugated verb must be in position 2.",
            "explanation": "When \"Heute\" occupies position 1, the verb \"spiele\" stays in position 2, pushing the subject \"ich\" to position 3.",
            "id": "seed-german-a1-regular-verbs-word-order-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-regular-verbs-word-order",
            "topic_name": "Regular Verbs & Basic Sentence Structure",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 6
      },
      {
        "slug": "a1-articles-cases",
        "chapter": "A1 Grammar",
        "cefr_level": "A1",
        "topic_name": "Articles, Nominative & Basic Accusative",
        "difficulty_level": "Medium",
        "summary": "Definite (der/die/das) and indefinite (ein/eine/ein) articles across nominative and accusative.",
        "explanation": "Every German noun has a grammatical gender: masculine (der), feminine (die), or neuter (das). The nominative marks the subject; the accusative marks the direct object. Only masculine changes in the accusative: der → den, ein → einen!",
        "vocabulary": [
          {
            "word": "der Tisch / den Tisch",
            "article": "der",
            "plural": "die Tische",
            "english": "table",
            "phonetic": "tish",
            "example": "Ich sehe den Tisch."
          },
          {
            "word": "die Lampe",
            "article": "die",
            "plural": "die Lampen",
            "english": "lamp",
            "phonetic": "LAHM-peh",
            "example": "Die Lampe ist hell."
          },
          {
            "word": "das Buch",
            "article": "das",
            "plural": "die Bücher",
            "english": "book",
            "phonetic": "bookh",
            "example": "Ich lese das Buch."
          }
        ],
        "grammarPoints": [
          "Nominative: der / die / das / die (pl)",
          "Accusative: den / die / das / die (pl)",
          "Remember: Only masculine changes between nominative and accusative!"
        ],
        "questions": [
          {
            "question_text": "Choose the correct article: \"Ich habe ___ Hund.\" (der Hund)",
            "question_type": "mcq",
            "options": [
              "einen",
              "ein",
              "eine",
              "der"
            ],
            "correct_answer": "einen",
            "difficulty": "Medium",
            "hint": "\"haben\" takes the accusative case, and Hund is masculine.",
            "explanation": "Masculine accusative indefinite article is \"einen\".",
            "id": "seed-german-a1-articles-cases-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-articles-cases",
            "topic_name": "Articles, Nominative & Basic Accusative",
            "source": "seed"
          },
          {
            "question_text": "Choose the correct definite article: \"Wir besuchen ___ Museum.\" (das Museum)",
            "question_type": "mcq",
            "options": [
              "das",
              "den",
              "der",
              "dem"
            ],
            "correct_answer": "das",
            "difficulty": "Easy",
            "hint": "Neuter nouns do not change between nominative and accusative.",
            "explanation": "Neuter accusative remains \"das\": Wir besuchen das Museum.",
            "id": "seed-german-a1-articles-cases-2",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-articles-cases",
            "topic_name": "Articles, Nominative & Basic Accusative",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 7
      },
      {
        "slug": "a1-negation-questions",
        "chapter": "A1 Grammar",
        "cefr_level": "A1",
        "topic_name": "Negation (nicht/kein) & Questions",
        "difficulty_level": "Medium",
        "summary": "Using kein vs nicht, W-questions (wer, was, wo, wann, warum), and yes/no questions.",
        "explanation": "Use \"kein-\" (inflected like \"ein\") to negate nouns without a definite article (\"Ich habe kein Geld\"). Use \"nicht\" to negate verbs, adjectives, or specific phrases. Yes/no questions start directly with the conjugated verb (V1).",
        "vocabulary": [
          {
            "word": "kein / keine / keinen",
            "article": "",
            "plural": "-",
            "english": "no / not a",
            "phonetic": "kine",
            "example": "Ich habe keinen Stift."
          },
          {
            "word": "nicht",
            "article": "",
            "plural": "-",
            "english": "not",
            "phonetic": "nikht",
            "example": "Das ist nicht schwer."
          },
          {
            "word": "warum / weil",
            "article": "",
            "plural": "-",
            "english": "why / because",
            "phonetic": "vah-ROOM / vile",
            "example": "Warum lernst du Deutsch?"
          }
        ],
        "grammarPoints": [
          "Yes/No question: Lernst du Deutsch? (Verb in position 1)",
          "W-question: Wo wohnst du? (W-word + Verb)"
        ],
        "questions": [
          {
            "question_text": "Complete the negation: \"Er hat ___ Auto.\" (das Auto)",
            "question_type": "mcq",
            "options": [
              "kein",
              "nicht",
              "keinen",
              "keine"
            ],
            "correct_answer": "kein",
            "difficulty": "Medium",
            "hint": "Negate the noun \"das Auto\" (neuter accusative) with a form of \"kein\".",
            "explanation": "Neuter accusative takes \"kein\": Er hat kein Auto.",
            "id": "seed-german-a1-negation-questions-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a1-negation-questions",
            "topic_name": "Negation (nicht/kein) & Questions",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 8
      },
      {
        "slug": "a2-travel-everyday",
        "chapter": "A2 Vocabulary",
        "cefr_level": "A2",
        "topic_name": "Travel & Everyday Situations",
        "difficulty_level": "Medium",
        "summary": "Buying train tickets, hotel bookings, weather, and describing past trips.",
        "explanation": "At A2 level, you combine vocabulary with modal verbs and past tenses to handle real travel situations like missed trains, reservations, and directions.",
        "vocabulary": [
          {
            "word": "die Fahrkarte",
            "article": "die",
            "plural": "die Fahrkarten",
            "english": "ticket",
            "phonetic": "dee FAHR-kar-teh",
            "example": "Ich muss eine Fahrkarte kaufen."
          },
          {
            "word": "umsteigen",
            "article": "",
            "plural": "-",
            "english": "to transfer (train/bus)",
            "phonetic": "OOM-shtai-gen",
            "example": "In Frankfurt müssen wir umsteigen."
          },
          {
            "word": "die Verspätung",
            "article": "die",
            "plural": "die Verspätungen",
            "english": "delay",
            "phonetic": "dee fer-SHPAY-toong",
            "example": "Der Zug hat zehn Minuten Verspätung."
          },
          {
            "word": "der Koffer",
            "article": "der",
            "plural": "die Koffer",
            "english": "suitcase",
            "phonetic": "dare KOF-er",
            "example": "Mein Koffer ist sehr schwer."
          }
        ],
        "grammarPoints": [
          "umsteigen (separable): Wir steigen in München um.",
          "mit dem Zug fahren (dative after mit!)."
        ],
        "questions": [
          {
            "question_text": "What does \"Der Zug hat Verspätung\" mean?",
            "question_type": "mcq",
            "options": [
              "The train is delayed",
              "The train has arrived early",
              "The train is cancelled",
              "The ticket is expensive"
            ],
            "correct_answer": "The train is delayed",
            "difficulty": "Easy",
            "hint": "\"spät\" means late.",
            "explanation": "\"Verspätung haben\" means to be delayed.",
            "id": "seed-german-a2-travel-everyday-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-travel-everyday",
            "topic_name": "Travel & Everyday Situations",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 9
      },
      {
        "slug": "a2-health-work-education",
        "chapter": "A2 Vocabulary",
        "cefr_level": "A2",
        "topic_name": "Health, Education & Work",
        "difficulty_level": "Medium",
        "summary": "Doctor visits, school subjects, careers, and giving advice with \"sollen\".",
        "explanation": "Talking about health often uses the dative pronoun (\"Mir tut der Kopf weh\" — My head hurts) and modal verbs like \"sollen\" (should) or \"dürfen\" (may).",
        "vocabulary": [
          {
            "word": "der Arzt / die Ärztin",
            "article": "der/die",
            "plural": "die Ärzte",
            "english": "doctor",
            "phonetic": "artst",
            "example": "Ich gehe heute zum Arzt."
          },
          {
            "word": "das Fieber",
            "article": "das",
            "plural": "-",
            "english": "fever",
            "phonetic": "FEE-ber",
            "example": "Er hat hohes Fieber."
          },
          {
            "word": "der Beruf",
            "article": "der",
            "plural": "die Berufe",
            "english": "profession / job",
            "phonetic": "beh-ROOF",
            "example": "Was ist dein Traumberuf?"
          },
          {
            "word": "die Prüfung",
            "article": "die",
            "plural": "die Prüfungen",
            "english": "exam",
            "phonetic": "PRUE-foong",
            "example": "Nächste Woche schreibe ich eine Prüfung."
          }
        ],
        "grammarPoints": [
          "Mir tut ... weh (dative)",
          "Du solltest viel Wasser trinken."
        ],
        "questions": [
          {
            "question_text": "Which word means \"exam\" in German?",
            "question_type": "mcq",
            "options": [
              "die Prüfung",
              "die Verspätung",
              "die Wohnung",
              "die Rechnung"
            ],
            "correct_answer": "die Prüfung",
            "difficulty": "Easy",
            "hint": "From the verb \"prüfen\" (to test).",
            "explanation": "\"die Prüfung\" means exam or test.",
            "id": "seed-german-a2-health-work-education-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-health-work-education",
            "topic_name": "Health, Education & Work",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 10
      },
      {
        "slug": "a2-hobbies-relationships",
        "chapter": "A2 Vocabulary",
        "cefr_level": "A2",
        "topic_name": "Hobbies & Relationships",
        "difficulty_level": "Medium",
        "summary": "Discussing free-time activities, preferences with \"gern\", friends, and opinions.",
        "explanation": "Express preferences clearly using \"gern\" (gladly), \"lieber\" (preferably), and \"am liebsten\" (most of all), plus dative verbs like \"helfen\" and \"gefallen\".",
        "vocabulary": [
          {
            "word": "das Hobby",
            "article": "das",
            "plural": "die Hobbys",
            "english": "hobby",
            "phonetic": "HOB-ee",
            "example": "Mein Lieblingshobby ist Fotografie."
          },
          {
            "word": "sich treffen",
            "article": "",
            "plural": "-",
            "english": "to meet up",
            "phonetic": "zikh TREF-en",
            "example": "Wir treffen uns am Wochenende."
          },
          {
            "word": "die Freundschaft",
            "article": "die",
            "plural": "die Freundschaften",
            "english": "friendship",
            "phonetic": "FROYND-shahft",
            "example": "Freundschaft ist mir sehr wichtig."
          }
        ],
        "grammarPoints": [
          "Ich spiele gern Fußball, aber ich schwimme lieber.",
          "Reflexive: Ich treffe mich mit Freunden."
        ],
        "questions": [
          {
            "question_text": "How do you say \"I like reading\" naturally in German?",
            "question_type": "mcq",
            "options": [
              "Ich lese gern.",
              "Ich gern lese.",
              "Ich bin lesen.",
              "Ich mag gelesen."
            ],
            "correct_answer": "Ich lese gern.",
            "difficulty": "Easy",
            "hint": "Place \"gern\" after the verb.",
            "explanation": "German uses verb + \"gern\" to express liking an activity.",
            "id": "seed-german-a2-hobbies-relationships-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-hobbies-relationships",
            "topic_name": "Hobbies & Relationships",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 11
      },
      {
        "slug": "a2-dative-vs-accusative",
        "chapter": "A2 Grammar",
        "cefr_level": "A2",
        "topic_name": "Dative Case & Accusative vs Dative",
        "difficulty_level": "Hard",
        "summary": "Indirect objects, dative articles (dem, der, dem, den + -n), dative verbs, and two-way prepositions.",
        "explanation": "The dative case marks the indirect object (the recipient \"to/for whom\") and is triggered by prepositions like \"aus, bei, mit, nach, seit, von, zu\" and verbs like \"helfen, danken, gehören, gefallen\". Two-way prepositions (in, an, auf, unter, über...) take accusative for motion/direction (\"wohin?\") and dative for static location (\"wo?\").",
        "vocabulary": [
          {
            "word": "mit dem Bus",
            "article": "der",
            "plural": "-",
            "english": "by bus (dative masc.)",
            "phonetic": "mit dame booss",
            "example": "Ich fahre mit dem Bus zur Schule."
          },
          {
            "word": "helfen (+ Dativ)",
            "article": "",
            "plural": "-",
            "english": "to help",
            "phonetic": "HEL-fen",
            "example": "Kannst du mir helfen?"
          },
          {
            "word": "gefallen (+ Dativ)",
            "article": "",
            "plural": "-",
            "english": "to please / like",
            "phonetic": "geh-FAH-len",
            "example": "Das Buch gefällt meiner Schwester."
          }
        ],
        "grammarPoints": [
          "Dative articles: dem (m), der (f), dem (n), den + -n (pl)",
          "Always dative prepositions: aus, bei, mit, nach, seit, von, zu",
          "Wechselpräpositionen: Wohin? -> Accusative | Wo? -> Dative"
        ],
        "readingPassage": {
          "title": "Im Klassenzimmer",
          "german": "Ich lege mein Heft auf den Tisch. Jetzt liegt das Heft auf dem Tisch. Nach dem Unterricht gehe ich mit meiner Freundin in die Bibliothek.",
          "questions": [
            {
              "q": "Warum steht im ersten Satz \"auf den Tisch\" und im zweiten \"auf dem Tisch\"?",
              "a": "Legen (wohin?) = Akkusativ; liegen (wo?) = Dativ."
            }
          ]
        },
        "questions": [
          {
            "question_text": "Choose the correct article: \"Ich fahre mit ___ Zug.\" (der Zug)",
            "question_type": "mcq",
            "options": [
              "dem",
              "den",
              "der",
              "des"
            ],
            "correct_answer": "dem",
            "difficulty": "Medium",
            "hint": "\"mit\" ALWAYS triggers the dative case.",
            "explanation": "Masculine dative article is \"dem\": mit dem Zug.",
            "id": "seed-german-a2-dative-vs-accusative-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-dative-vs-accusative",
            "topic_name": "Dative Case & Accusative vs Dative",
            "source": "seed"
          },
          {
            "question_text": "Choose the correct option: \"Das Buch liegt auf ___ Tisch.\" (static location, der Tisch)",
            "question_type": "mcq",
            "options": [
              "dem",
              "den",
              "der",
              "das"
            ],
            "correct_answer": "dem",
            "difficulty": "Hard",
            "hint": "\"liegen\" indicates static position (Wo?), so use dative.",
            "explanation": "Static location (\"wo?\") with \"auf\" uses the dative: auf dem Tisch.",
            "id": "seed-german-a2-dative-vs-accusative-2",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-dative-vs-accusative",
            "topic_name": "Dative Case & Accusative vs Dative",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 12
      },
      {
        "slug": "a2-modal-separable-verbs",
        "chapter": "A2 Grammar",
        "cefr_level": "A2",
        "topic_name": "Modal Verbs & Separable Verbs",
        "difficulty_level": "Medium",
        "summary": "können, müssen, wollen, sollen, dürfen, mögen and sentence brackets (Satzklammer).",
        "explanation": "Modal verbs sit conjugated in position 2 and push the main verb in its infinitive form to the very end of the sentence, creating a \"sentence bracket\".",
        "vocabulary": [
          {
            "word": "müssen",
            "article": "",
            "plural": "-",
            "english": "must / have to",
            "phonetic": "MUE-sen",
            "example": "Ich muss heute viel lernen."
          },
          {
            "word": "können",
            "article": "",
            "plural": "-",
            "english": "can / be able to",
            "phonetic": "KOE-nen",
            "example": "Kannst du gut schwimmen?"
          },
          {
            "word": "dürfen",
            "article": "",
            "plural": "-",
            "english": "may / be allowed to",
            "phonetic": "DUER-fen",
            "example": "Hier darf man nicht parken."
          }
        ],
        "grammarPoints": [
          "Singular stems change in modal verbs: ich kann, du kannst, er kann (no -t on er/sie/es!).",
          "Sentence bracket: [Modal in Pos 2] ... [Infinitive at end]."
        ],
        "questions": [
          {
            "question_text": "Complete the sentence: \"Er ___ heute lange arbeiten.\" (müssen)",
            "question_type": "mcq",
            "options": [
              "muss",
              "müsst",
              "musst",
              "müssen"
            ],
            "correct_answer": "muss",
            "difficulty": "Medium",
            "hint": "For \"er/sie/es\", modal verbs have no \"-t\" ending and match the \"ich\" form.",
            "explanation": "ich muss / er muss: Er muss heute lange arbeiten.",
            "id": "seed-german-a2-modal-separable-verbs-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-modal-separable-verbs",
            "topic_name": "Modal Verbs & Separable Verbs",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 13
      },
      {
        "slug": "a2-perfekt-past-tense",
        "chapter": "A2 Grammar",
        "cefr_level": "A2",
        "topic_name": "Perfect Tense (Perfekt) & Past Basics",
        "difficulty_level": "Hard",
        "summary": "Conversational past with haben/sein + Partizip II, plus Präteritum of sein/haben.",
        "explanation": "In spoken German, the past is usually expressed with Perfekt: auxiliary (\"haben\" or \"sein\") in position 2 + Partizip II at the end. Use \"sein\" for verbs of movement/change of state (gehen, fahren, fliegen, bleiben, sein).",
        "vocabulary": [
          {
            "word": "gemacht",
            "article": "",
            "plural": "-",
            "english": "did / made (machen)",
            "phonetic": "geh-MAKHT",
            "example": "Ich habe meine Hausaufgaben gemacht."
          },
          {
            "word": "gegangen",
            "article": "",
            "plural": "-",
            "english": "went (gehen, with sein)",
            "phonetic": "geh-GAHNG-en",
            "example": "Wir sind ins Kino gegangen."
          },
          {
            "word": "war / hatte",
            "article": "",
            "plural": "-",
            "english": "was / had (Präteritum)",
            "phonetic": "vahr / HAH-teh",
            "example": "Gestern war ich sehr müde."
          }
        ],
        "grammarPoints": [
          "Regular Partizip II: ge- + stem + -t (gespielt, gelernt).",
          "Motion/change of state takes \"sein\": Ich bin nach Berlin gefahren."
        ],
        "questions": [
          {
            "question_text": "Choose the correct auxiliary: \"Gestern ___ wir ins Museum gegangen.\"",
            "question_type": "mcq",
            "options": [
              "sind",
              "haben",
              "waren",
              "hatten"
            ],
            "correct_answer": "sind",
            "difficulty": "Medium",
            "hint": "\"gehen\" describes movement from A to B.",
            "explanation": "Verbs of motion take \"sein\" in Perfekt: Wir sind gegangen.",
            "id": "seed-german-a2-perfekt-past-tense-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-perfekt-past-tense",
            "topic_name": "Perfect Tense (Perfekt) & Past Basics",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 14
      },
      {
        "slug": "a2-comparative-prepositions",
        "chapter": "A2 Grammar",
        "cefr_level": "A2",
        "topic_name": "Comparative, Superlative & Prepositions",
        "difficulty_level": "Medium",
        "summary": "Comparing with -er + als, so ... wie, am -sten, and key accusative/dative prepositions.",
        "explanation": "Form comparatives by adding \"-er\" (with umlaut on many short adjectives like alt → älter, groß → größer). Use \"als\" (than) for unequal comparisons and \"so ... wie\" (as ... as) for equal ones.",
        "vocabulary": [
          {
            "word": "schneller als",
            "article": "",
            "plural": "-",
            "english": "faster than",
            "phonetic": "SHNEL-er ahls",
            "example": "Der Zug ist schneller als der Bus."
          },
          {
            "word": "am besten",
            "article": "",
            "plural": "-",
            "english": "the best",
            "phonetic": "ahm BES-ten",
            "example": "Mathe gefällt mir am besten."
          }
        ],
        "grammarPoints": [
          "gut → besser → am besten",
          "viel → mehr → am meisten",
          "gern → lieber → am liebsten"
        ],
        "questions": [
          {
            "question_text": "What is the comparative form of \"gut\" (good)?",
            "question_type": "text",
            "correct_answer": "besser",
            "accepted_answers": [
              "besser"
            ],
            "difficulty": "Easy",
            "hint": "\"gut\" has an irregular comparative (just like good → better).",
            "explanation": "gut → besser → am besten.",
            "id": "seed-german-a2-comparative-prepositions-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-comparative-prepositions",
            "topic_name": "Comparative, Superlative & Prepositions",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 15
      },
      {
        "slug": "a2-subordinate-clauses",
        "chapter": "A2 Grammar",
        "cefr_level": "A2",
        "topic_name": "Subordinate Clauses & Word Order",
        "difficulty_level": "Hard",
        "summary": "Nebensätze with weil, dass, wenn, obwohl — kicking the conjugated verb to the end.",
        "explanation": "Subordinating conjunctions (weil, dass, wenn, obwohl) introduce dependent clauses where the conjugated verb moves to the VERY END of the clause, preceded by a comma.",
        "vocabulary": [
          {
            "word": "weil",
            "article": "",
            "plural": "-",
            "english": "because (verb-final)",
            "phonetic": "vile",
            "example": "Ich lerne Deutsch, weil ich in Berlin studieren möchte."
          },
          {
            "word": "dass",
            "article": "",
            "plural": "-",
            "english": "that (verb-final)",
            "phonetic": "dahs",
            "example": "Ich glaube, dass Physik spannend ist."
          },
          {
            "word": "wenn",
            "article": "",
            "plural": "-",
            "english": "if / when (verb-final)",
            "phonetic": "ven",
            "example": "Wenn es regnet, bleiben wir zu Hause."
          }
        ],
        "grammarPoints": [
          "Comma before weil/dass/wenn.",
          "Conjugated verb moves to the end of the subordinate clause!"
        ],
        "questions": [
          {
            "question_text": "Choose the grammatically correct sentence:",
            "question_type": "mcq",
            "options": [
              "Ich bleibe zu Hause, weil ich krank bin.",
              "Ich bleibe zu Hause, weil ich bin krank.",
              "Ich bleibe zu Hause weil bin ich krank.",
              "Ich bleibe zu Hause, denn ich krank bin."
            ],
            "correct_answer": "Ich bleibe zu Hause, weil ich krank bin.",
            "difficulty": "Medium",
            "hint": "\"weil\" pushes the conjugated verb \"bin\" to the end of its clause.",
            "explanation": "With \"weil\", the finite verb (\"bin\") must appear at the very end.",
            "id": "seed-german-a2-subordinate-clauses-1",
            "subject_slug": "german",
            "subject_name": "German",
            "topic_slug": "a2-subordinate-clauses",
            "topic_name": "Subordinate Clauses & Word Order",
            "source": "seed"
          }
        ],
        "subject_slug": "german",
        "subject_name": "German",
        "sort_order": 16
      }
    ]
  }
};
