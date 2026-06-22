const questions = [
  {
    question: "日本の祝日「文化の日」は何月何日？",
    choices: ["10月10日", "11月3日", "11月23日", "12月23日"],
    answer: 1,
    explanation: "11月3日は「文化の日」です。文化の振興をはかることを目的とした国民の祝日で、明治天皇の誕生日に由来します。"
  },
  {
    question: "世界で最も面積が大きい国はどこ？",
    choices: ["中国", "アメリカ", "カナダ", "ロシア"],
    answer: 3,
    explanation: "ロシアの面積は約1,710万km²で世界最大。日本の約45倍の広さを誇ります。"
  },
  {
    question: "元素記号「Fe」は何の元素？",
    choices: ["銅", "鉄", "金", "銀"],
    answer: 1,
    explanation: "「Fe」はラテン語の「Ferrum（フェルム）」に由来する鉄の元素記号です。原子番号は26。"
  },
  {
    question: "「走れメロス」の作者は誰？",
    choices: ["芥川龍之介", "夏目漱石", "太宰治", "川端康成"],
    answer: 2,
    explanation: "「走れメロス」は太宰治が1940年（昭和15年）に発表した短編小説で、友情と信頼をテーマにした名作です。"
  },
  {
    question: "人体の内臓の中で最も重い（大きい）臓器はどれ？",
    choices: ["心臓", "肺", "胃", "肝臓"],
    answer: 3,
    explanation: "肝臓は成人で約1〜1.5kgあり、人体の内臓の中で最も重い臓器です。栄養の代謝・解毒・胆汁の生成など多くの役割を担います。"
  },
  {
    question: "太陽系で最も大きな惑星はどれ？",
    choices: ["土星", "天王星", "木星", "海王星"],
    answer: 2,
    explanation: "木星は直径が地球の約11倍、質量は太陽系の全惑星を合わせた質量の約2.5倍もある最大の惑星です。"
  },
  {
    question: "日本で最も高い山は？",
    choices: ["北岳", "穂高岳", "槍ヶ岳", "富士山"],
    answer: 3,
    explanation: "富士山の標高は3,776mで日本最高峰です。静岡県と山梨県にまたがり、2013年にユネスコ世界文化遺産に登録されました。"
  },
  {
    question: "「吾輩は猫である」の著者は誰？",
    choices: ["芥川龍之介", "太宰治", "夏目漱石", "島崎藤村"],
    answer: 2,
    explanation: "「吾輩は猫である」は夏目漱石が1905年（明治38年）に発表した長編小説で、猫の視点から人間社会を風刺した名作です。"
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const startScreen   = document.getElementById('start-screen');
const quizScreen    = document.getElementById('quiz-screen');
const resultScreen  = document.getElementById('result-screen');
const startBtn      = document.getElementById('start-btn');
const nextBtn       = document.getElementById('next-btn');
const retryBtn      = document.getElementById('retry-btn');
const questionText  = document.getElementById('question-text');
const choicesEl     = document.getElementById('choices');
const feedbackEl    = document.getElementById('feedback');
const feedbackText  = document.getElementById('feedback-text');
const progressText  = document.getElementById('progress-text');
const progressFill  = document.getElementById('progress-fill');
const scoreEl       = document.getElementById('score');
const totalEl       = document.getElementById('total');
const resultMessage = document.getElementById('result-message');

function showScreen(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

function loadQuestion() {
  answered = false;
  const q = questions[currentQuestion];

  progressText.textContent = `問${currentQuestion + 1} / ${questions.length}`;
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;

  questionText.textContent = q.question;
  choicesEl.innerHTML = '';
  feedbackEl.className = 'feedback hidden';
  nextBtn.classList.add('hidden');

  q.choices.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(index));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestion];
  const choiceBtns = document.querySelectorAll('.choice-btn');

  choiceBtns.forEach(btn => (btn.disabled = true));

  const isCorrect = index === q.answer;

  if (isCorrect) {
    score++;
    choiceBtns[index].classList.add('correct');
    feedbackEl.className = 'feedback correct';
    feedbackText.innerHTML = `<strong>✓ 正解！</strong><br>${q.explanation}`;
  } else {
    choiceBtns[index].classList.add('incorrect');
    choiceBtns[q.answer].classList.add('correct');
    feedbackEl.className = 'feedback incorrect';
    feedbackText.innerHTML = `<strong>✗ 不正解</strong>　正解は「${q.choices[q.answer]}」です。<br>${q.explanation}`;
  }

  const isLast = currentQuestion === questions.length - 1;
  nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ';
  nextBtn.classList.remove('hidden');
}

function showResult() {
  progressFill.style.width = '100%';
  scoreEl.textContent = score;
  totalEl.textContent = questions.length;

  const messages = [
    { min: 8, text: '🎉 全問正解！素晴らしい！' },
    { min: 6, text: '👍 よくできました！' },
    { min: 4, text: '😊 なかなかよいです！' },
    { min: 1, text: '📚 もう少し勉強してみましょう！' },
    { min: 0, text: '💪 次は挽回できるはず！' }
  ];
  resultMessage.textContent = messages.find(m => score >= m.min).text;

  showScreen(resultScreen);
}

startBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  showScreen(quizScreen);
  loadQuestion();
});

nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

retryBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  showScreen(quizScreen);
  loadQuestion();
});
