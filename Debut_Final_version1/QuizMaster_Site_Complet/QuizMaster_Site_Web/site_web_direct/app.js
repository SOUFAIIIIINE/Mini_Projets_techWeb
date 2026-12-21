const INITIAL_QUIZZES = [
  {
    id: "quiz-angular-17",
    titre: "Angular 17+ & Signals",
    description: "Maîtrisez les composants standalone, la nouvelle syntaxe @if/@for et la réactivité avec Signals.",
    categorie: "Développement Web",
    difficulte: "Moyen",
    tempsParQuestion: 20,
    questions: [
      { id: 1, enonce: "Quelle fonction permet de créer un état réactif modifiable dans Angular 17+ ?", reponses: [{ id: 1, texte: "signal()" }, { id: 2, texte: "computed()" }, { id: 3, texte: "ngModel()" }, { id: 4, texte: "observable()" }], bonneReponseId: 1, explication: "signal() crée un signal accessible en lecture et écriture via .set() et .update()." },
      { id: 2, enonce: "Quelle directive remplace *ngFor dans la syntaxe intégrée d'Angular 17+ ?", reponses: [{ id: 1, texte: "@loop" }, { id: 2, texte: "@for" }, { id: 3, texte: "@each" }, { id: 4, texte: "@repeat" }], bonneReponseId: 2, explication: "@for avec track améliore les performances de rendu." },
      { id: 3, enonce: "Quel mot-clé est obligatoire dans un bloc @for ?", reponses: [{ id: 1, texte: "index" }, { id: 2, texte: "key" }, { id: 3, texte: "track" }, { id: 4, texte: "let" }], bonneReponseId: 3, explication: "track permet à Angular d'identifier chaque élément de la collection." },
      { id: 4, enonce: "Comment injecter un service sans constructeur dans un composant standalone ?", reponses: [{ id: 1, texte: "useService()" }, { id: 2, texte: "inject()" }, { id: 3, texte: "provide()" }, { id: 4, texte: "getService()" }], bonneReponseId: 2, explication: "La fonction inject() s'utilise directement dans la classe." },
      { id: 5, enonce: "Quelle classe permet de gérer un tableau dynamique dans un Reactive Form ?", reponses: [{ id: 1, texte: "FormGroup" }, { id: 2, texte: "FormList" }, { id: 3, texte: "FormArray" }, { id: 4, texte: "FormCollection" }], bonneReponseId: 3, explication: "FormArray gère une liste dynamique de contrôles." }
    ]
  },
  {
    id: "quiz-ts-strict",
    titre: "TypeScript & Programmation Moderne",
    description: "Testez vos connaissances sur le typage strict, les interfaces, les génériques et ES2022.",
    categorie: "Langages",
    difficulte: "Facile",
    tempsParQuestion: 15,
    questions: [
      { id: 1, enonce: "Quel mot-clé définit un contrat de structure pour un objet en TypeScript ?", reponses: [{ id: 1, texte: "struct" }, { id: 2, texte: "interface" }, { id: 3, texte: "schema" }, { id: 4, texte: "model" }], bonneReponseId: 2, explication: "interface permet de typer précisément la forme des objets." },
      { id: 2, enonce: "Quel type représente une valeur qui peut être absente ?", reponses: [{ id: 1, texte: "void" }, { id: 2, texte: "never" }, { id: 3, texte: "string | null" }, { id: 4, texte: "unknown" }], bonneReponseId: 3, explication: "Les types union garantissent la sécurité en mode strict." },
      { id: 3, enonce: "Quelle méthode JavaScript transforme chaque élément d'un tableau en un nouveau tableau ?", reponses: [{ id: 1, texte: "forEach()" }, { id: 2, texte: "filter()" }, { id: 3, texte: "map()" }, { id: 4, texte: "reduce()" }], bonneReponseId: 3, explication: "map() retourne un nouveau tableau transformé." },
      { id: 4, enonce: "Que signifie l'option 'strict: true' dans tsconfig.json ?", reponses: [{ id: 1, texte: "Active toutes les vérifications strictes de type" }, { id: 2, texte: "Interdit le CSS" }, { id: 3, texte: "Compresse le code" }, { id: 4, texte: "Désactive async/await" }], bonneReponseId: 1, explication: "strict: true active strictNullChecks, noImplicitAny, etc." },
      { id: 5, enonce: "Quel opérateur permet d'accéder en sécurité à une propriété potentiellement null ?", reponses: [{ id: 1, texte: "??" }, { id: 2, texte: "?." }, { id: 3, texte: "::" }, { id: 4, texte: "=>" }], bonneReponseId: 2, explication: "L'optional chaining (?.) évite les erreurs TypeError." }
    ]
  },
  {
    id: "quiz-algo-bdd",
    titre: "Architecture Web, Réseaux & SQL",
    description: "Évaluez vos acquis en protocoles HTTP, bases de données relationnelles et stockage local.",
    categorie: "Informatique",
    difficulte: "Difficile",
    tempsParQuestion: 25,
    questions: [
      { id: 1, enonce: "Quel code de statut HTTP indique qu'une ressource n'a pas été trouvée ?", reponses: [{ id: 1, texte: "200" }, { id: 2, texte: "403" }, { id: 3, texte: "404" }, { id: 4, texte: "500" }], bonneReponseId: 3, explication: "404 Not Found indique que la ressource est introuvable." },
      { id: 2, enonce: "Quelle méthode permet de stocker un objet JSON dans localStorage ?", reponses: [{ id: 1, texte: "localStorage.save(obj)" }, { id: 2, texte: "localStorage.setItem(key, JSON.stringify(obj))" }, { id: 3, texte: "localStorage.push(key, obj)" }, { id: 4, texte: "localStorage.write(obj)" }], bonneReponseId: 2, explication: "localStorage ne stocke que des chaînes de caractères." },
      { id: 3, enonce: "En SQL, quelle clause filtre les résultats après un GROUP BY ?", reponses: [{ id: 1, texte: "WHERE" }, { id: 2, texte: "HAVING" }, { id: 3, texte: "ORDER BY" }, { id: 4, texte: "DISTINCT" }], bonneReponseId: 2, explication: "HAVING filtre les groupes créés par GROUP BY." },
      { id: 4, enonce: "Quel mécanisme charge un composant Angular uniquement à la demande ?", reponses: [{ id: 1, texte: "Eager Loading" }, { id: 2, texte: "Lazy Loading (loadComponent)" }, { id: 3, texte: "Pre-rendering" }, { id: 4, texte: "Data Binding" }], bonneReponseId: 2, explication: "loadComponent charge la route dynamiquement." },
      { id: 5, enonce: "Quel attribut HTML active l'affichage de droite à gauche pour l'arabe ?", reponses: [{ id: 1, texte: "align='right'" }, { id: 2, texte: "lang='rtl'" }, { id: 3, texte: "dir='rtl'" }, { id: 4, texte: "text='arabic'" }], bonneReponseId: 3, explication: "dir='rtl' inverse le sens de mise en page." }
    ]
  }
];

const I18N = {
  fr: {
    nav_accueil: "Accueil", nav_catalogue: "Catalogue", nav_creer: "Créer un Quiz", nav_historique: "Historique",
    hero_titre: "Testez vos connaissances & réussissez vos examens",
    hero_sous_titre: "Créez vos propres quiz, entraînez-vous en mode Test ou passez un véritable Quiz Exam chronométré.",
    explorer_catalogue: "Explorer le catalogue", creer_quiz: "Créer un quiz",
    quiz_disponibles: "Quiz disponibles", parties_jouees: "Parties jouées",
    mode_test: "Quiz Test", mode_exam: "Quiz Exam",
    desc_mode_test: "Idéal pour s'entraîner : correction immédiate après chaque réponse et suivi du score en direct.",
    desc_mode_exam: "Conditions d'examen : délai de suspense avant la révélation de la solution et note finale sur 20.",
    catalogue_sub: "Choisissez un quiz et lancez-le en mode Test ou Exam.",
    importer_json: "Importer JSON", rechercher: "Rechercher un quiz...",
    toutes_categories: "Toutes les catégories", toutes_difficultes: "Toutes les difficultés",
    questions: "questions", top5: "Classement Top 5", aucun_score: "Aucun score enregistré.",
    info_exam_modal: "Mode Exam : la solution n'apparaîtra qu'après un court délai de vérification et votre note finale sera calculée à la fin.",
    info_test_modal: "Mode Test : entraînement interactif avec correction instantanée à chaque question.",
    votre_pseudo: "Votre pseudo (pour le classement)", annuler: "Annuler", commencer: "Commencer →",
    question: "Question", note_a_la_fin: "Note révélée à la fin",
    verification_exam: "Vérification de votre réponse en cours... La solution va apparaître dans un instant.",
    temps_ecoule: "Temps écoulé !", bonne_reponse: "Excellente réponse !", mauvaise_reponse: "Réponse incorrecte",
    suivant: "Question suivante →", voir_note: "Voir ma note finale →",
    rejouer: "Rejouer ce quiz", retour_catalogue: "Retour au catalogue",
    recap_reponses: "Récapitulatif détaillé des réponses",
    effacer_historique: "Effacer l'historique", historique_vide: "Aucune partie enregistrée pour le moment."
  },
  en: {
    nav_accueil: "Home", nav_catalogue: "Catalog", nav_creer: "Create Quiz", nav_historique: "History",
    hero_titre: "Test your knowledge & ace your exams",
    hero_sous_titre: "Build your own quizzes, practice in Test mode, or take a timed Quiz Exam.",
    explorer_catalogue: "Explore catalog", creer_quiz: "Create a quiz",
    quiz_disponibles: "Available quizzes", parties_jouees: "Games played",
    mode_test: "Quiz Test", mode_exam: "Quiz Exam",
    desc_mode_test: "Great for practice: instant feedback after every answer and live score tracking.",
    desc_mode_exam: "Exam conditions: suspense delay before revealing the solution and final grade out of 20.",
    catalogue_sub: "Pick a quiz and start it in Test or Exam mode.",
    importer_json: "Import JSON", rechercher: "Search quizzes...",
    toutes_categories: "All categories", toutes_difficultes: "All difficulties",
    questions: "questions", top5: "Top 5 Leaderboard", aucun_score: "No scores recorded yet.",
    info_exam_modal: "Exam Mode: the solution appears after a short delay and your final grade is revealed at the end.",
    info_test_modal: "Test Mode: interactive practice with instant correction on every question.",
    votre_pseudo: "Your nickname (for leaderboard)", annuler: "Cancel", commencer: "Start →",
    question: "Question", note_a_la_fin: "Grade revealed at the end",
    verification_exam: "Checking your answer... The solution will appear shortly.",
    temps_ecoule: "Time's up!", bonne_reponse: "Great job! Correct answer.", mauvaise_reponse: "Incorrect answer",
    suivant: "Next question →", voir_note: "See my final grade →",
    rejouer: "Play again", retour_catalogue: "Back to catalog",
    recap_reponses: "Detailed answer review",
    effacer_historique: "Clear history", historique_vide: "No games recorded yet."
  },
  ar: {
    nav_accueil: "الرئيسية", nav_catalogue: "قائمة الاختبارات", nav_creer: "إنشاء اختبار", nav_historique: "السجل",
    hero_titre: "اختبر معلوماتك واستعد لامتحاناتك بنجاح",
    hero_sous_titre: "أنشئ اختباراتك الخاصة، تدرب في وضع الاختبار التجريبي أو خض امتحاناً رسمياً بمؤقت.",
    explorer_catalogue: "تصفح الاختبارات", creer_quiz: "إنشاء اختبار جديد",
    quiz_disponibles: "الاختبارات المتاحة", parties_jouees: "المشاركات المسجلة",
    mode_test: "Quiz Test (تدريب)", mode_exam: "Quiz Exam (امتحان)",
    desc_mode_test: "مثالي للتدريب: تصحيح فوري بعد كل إجابة ومتابعة النتيجة مباشرة.",
    desc_mode_exam: "ظروف الامتحان: تأخير قصير قبل إظهار الحل وعرض النقطة النهائية على 20 في الختام.",
    catalogue_sub: "اختر اختباراً وابدأ في وضع التدريب أو الامتحان.",
    importer_json: "استيراد JSON", rechercher: "ابحث عن اختبار...",
    toutes_categories: "جميع الفئات", toutes_difficultes: "جميع المستويات",
    questions: "أسئلة", top5: "أفضل 5 نتائج", aucun_score: "لا توجد نتائج مسجلة.",
    info_exam_modal: "وضع الامتحان: الحل لا يظهر فوراً بل بعد لحظات قليلة، وتُعرض نقطتك النهائية في الأخير.",
    info_test_modal: "وضع التدريب: تصحيح فوري ومباشر بعد كل سؤال.",
    votre_pseudo: "اسمك المستعار", annuler: "إلغاء", commencer: "ابدأ الآن ←",
    question: "السؤال", note_a_la_fin: "النقطة تظهر في النهاية",
    verification_exam: "جاري التحقق من إجابتك... سيظهر الحل بعد لحظات قليلة.",
    temps_ecoule: "انتهى الوقت!", bonne_reponse: "إجابة صحيحة وممتازة!", mauvaise_reponse: "إجابة خاطئة",
    suivant: "السؤال التالي ←", voir_note: "عرض النقطة النهائية ←",
    rejouer: "إعادة الاختبار", retour_catalogue: "العودة إلى القائمة",
    recap_reponses: "ملخص الإجابات التفصيلي",
    effacer_historique: "مسح السجل", historique_vide: "لا توجد محاولات مسجلة حالياً."
  }
};

const state = {
  lang: localStorage.getItem("qm_lang") || "fr",
  dark: localStorage.getItem("qm_dark") === "true",
  view: "accueil",
  search: "",
  catFilter: "Toutes",
  diffFilter: "Toutes",
  pendingLaunch: null,
  play: null,
  timerId: null,
  revealTimeout: null
};

const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || k;

function getQuizzes() {
  const custom = JSON.parse(localStorage.getItem("qm_custom_quizzes") || "[]");
  return [...INITIAL_QUIZZES, ...custom];
}

function getHistory() {
  return JSON.parse(localStorage.getItem("qm_history") || "[]");
}

function getLeaderboard(quizId) {
  const all = JSON.parse(localStorage.getItem("qm_leaderboard") || "{}");
  return all[quizId] || [];
}

function saveResult(res) {
  localStorage.setItem("qm_last_result", JSON.stringify(res));
  const hist = [res, ...getHistory()].slice(0, 10);
  localStorage.setItem("qm_history", JSON.stringify(hist));

  const all = JSON.parse(localStorage.getItem("qm_leaderboard") || "{}");
  const list = all[res.quizId] || [];
  list.push({ pseudo: res.pseudo, score: res.score, total: res.total, noteSur20: res.noteSur20, mode: res.mode });
  list.sort((a, b) => b.score - a.score || b.noteSur20 - a.noteSur20);
  all[res.quizId] = list.slice(0, 5);
  localStorage.setItem("qm_leaderboard", JSON.stringify(all));
}

function applyThemeAndLang() {
  document.body.classList.toggle("dark-theme", state.dark);
  document.getElementById("themeToggle").textContent = state.dark ? "☀️" : "🌙";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === state.lang));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.nav === state.view));
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
}

function clearTimers() {
  if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  if (state.revealTimeout) { clearTimeout(state.revealTimeout); state.revealTimeout = null; }
}

function navigate(view) {
  clearTimers();
  state.view = view;
  applyThemeAndLang();
  render();
}

function render() {
  const root = document.getElementById("appRoot");
  if (state.view === "accueil") renderAccueil(root);
  else if (state.view === "catalogue") renderCatalogue(root);
  else if (state.view === "passage") renderPassage(root);
  else if (state.view === "resultats") renderResultats(root);
  else if (state.view === "creer") renderCreer(root);
  else if (state.view === "historique") renderHistorique(root);
}

function renderAccueil(root) {
  const quizzes = getQuizzes();
  const hist = getHistory();
  root.innerHTML = `
    <section class="hero animate-fade">
      <div class="hero-badge">✨ QuizMaster • HTML5 / CSS3 / JS & Angular 17+</div>
      <h1>${t("hero_titre")}</h1>
      <p class="hero-sub">${t("hero_sous_titre")}</p>
      <div class="hero-cta">
        <button class="btn btn-primary" onclick="navigate('catalogue')">🚀 ${t("explorer_catalogue")}</button>
        <button class="btn btn-secondary" onclick="navigate('creer')">➕ ${t("creer_quiz")}</button>
      </div>
      <div class="stats-bar">
        <div class="stat-item"><span class="stat-val">${quizzes.length}</span><span class="stat-lbl">${t("quiz_disponibles")}</span></div>
        <div class="stat-item"><span class="stat-val">2</span><span class="stat-lbl">Quiz Test & Quiz Exam</span></div>
        <div class="stat-item"><span class="stat-val">${hist.length}</span><span class="stat-lbl">${t("parties_jouees")}</span></div>
      </div>
    </section>
    <section class="modes-showcase animate-fade">
      <div class="mode-card">
        <div class="mode-icon test-icon">🧪</div>
        <h3>${t("mode_test")}</h3>
        <p>${t("desc_mode_test")}</p>
      </div>
      <div class="mode-card">
        <div class="mode-icon exam-icon">🎓</div>
        <h3>${t("mode_exam")}</h3>
        <p>${t("desc_mode_exam")}</p>
      </div>
    </section>
  `;
}

function renderCatalogue(root) {
  const quizzes = getQuizzes();
  const cats = ["Toutes", ...new Set(quizzes.map(q => q.categorie))];
  const filtered = quizzes.filter(q => {
    const okCat = state.catFilter === "Toutes" || q.categorie === state.catFilter;
    const okDiff = state.diffFilter === "Toutes" || q.difficulte === state.diffFilter;
    const term = state.search.toLowerCase();
    const okTerm = !term || q.titre.toLowerCase().includes(term) || q.description.toLowerCase().includes(term);
    return okCat && okDiff && okTerm;
  });

  root.innerHTML = `
    <section class="animate-fade">
      <header class="page-header">
        <div>
          <h2>📚 ${t("nav_catalogue")}</h2>
          <p style="color:var(--text-muted)">${t("catalogue_sub")}</p>
        </div>
        <label class="btn btn-outline">
          ⬆️ ${t("importer_json")}
          <input type="file" id="importJsonInput" accept=".json" hidden />
        </label>
      </header>

      <div class="filters-bar">
        <input type="text" id="searchInput" class="input-control" placeholder="${t("rechercher")}" value="${state.search}" />
        <select id="catSelect" class="input-control">
          ${cats.map(c => `<option value="${c}" ${state.catFilter === c ? "selected" : ""}>${c === "Toutes" ? t("toutes_categories") : c}</option>`).join("")}
        </select>
        <select id="diffSelect" class="input-control">
          <option value="Toutes" ${state.diffFilter === "Toutes" ? "selected" : ""}>${t("toutes_difficultes")}</option>
          <option value="Facile" ${state.diffFilter === "Facile" ? "selected" : ""}>Facile</option>
          <option value="Moyen" ${state.diffFilter === "Moyen" ? "selected" : ""}>Moyen</option>
          <option value="Difficile" ${state.diffFilter === "Difficile" ? "selected" : ""}>Difficile</option>
        </select>
      </div>

      <div class="quiz-grid">
        ${filtered.map(q => {
          const badgeCls = q.difficulte === "Facile" ? "badge-facile" : q.difficulte === "Moyen" ? "badge-moyen" : "badge-difficile";
          const top = getLeaderboard(q.id);
          return `
            <article class="quiz-card">
              <div class="card-top">
                <span class="cat-pill">${q.categorie}</span>
                <span class="badge ${badgeCls}">${q.difficulte}</span>
              </div>
              <h3>${q.titre}</h3>
              <p class="card-desc">${q.description}</p>
              <div class="card-meta">
                <span>📝 ${q.questions.length} ${t("questions")}</span>
                <span>⏱️ ${q.tempsParQuestion}s / Q</span>
              </div>
              <div class="mode-actions">
                <button class="btn btn-outline mode-btn" onclick="openLaunchModal('${q.id}', 'test')">🧪 ${t("mode_test")}</button>
                <button class="btn btn-primary mode-btn" onclick="openLaunchModal('${q.id}', 'exam')">🎓 ${t("mode_exam")}</button>
              </div>
              <div class="card-footer">
                <button class="link-btn" onclick="toggleTop('top-${q.id}')">🏆 ${t("top5")} (${top.length})</button>
                <button class="link-btn" onclick="exportQuiz('${q.id}')">⬇️ JSON</button>
              </div>
              <div id="top-${q.id}" class="mini-leaderboard hidden">
                ${top.length === 0 ? `<p style="color:var(--text-muted);text-align:center">${t("aucun_score")}</p>` :
                  top.map((item, idx) => `<div class="top-row"><span>#${idx + 1} <strong>${item.pseudo}</strong> (${item.mode})</span><span class="top-score">${item.noteSur20}/20</span></div>`).join("")}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;

  document.getElementById("searchInput").addEventListener("input", (e) => { state.search = e.target.value; renderCatalogue(root); });
  document.getElementById("catSelect").addEventListener("change", (e) => { state.catFilter = e.target.value; renderCatalogue(root); });
  document.getElementById("diffSelect").addEventListener("change", (e) => { state.diffFilter = e.target.value; renderCatalogue(root); });
  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        if (obj.titre && Array.isArray(obj.questions)) {
          obj.id = "imp-" + Date.now();
          const custom = JSON.parse(localStorage.getItem("qm_custom_quizzes") || "[]");
          custom.push(obj);
          localStorage.setItem("qm_custom_quizzes", JSON.stringify(custom));
          renderCatalogue(root);
        }
      } catch { alert("JSON invalide"); }
    };
    reader.readAsText(file);
  });
}

window.toggleTop = (id) => document.getElementById(id)?.classList.toggle("hidden");

window.exportQuiz = (id) => {
  const q = getQuizzes().find(x => x.id === id);
  if (!q) return;
  const blob = new Blob([JSON.stringify(q, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${q.titre.toLowerCase().replace(/\s+/g, "_")}.json`;
  a.click();
};

window.openLaunchModal = (quizId, mode) => {
  const q = getQuizzes().find(x => x.id === quizId);
  if (!q) return;
  state.pendingLaunch = { quiz: q, mode };
  const badge = document.getElementById("modalModeBadge");
  badge.textContent = mode === "exam" ? `🎓 ${t("mode_exam")}` : `🧪 ${t("mode_test")}`;
  badge.classList.toggle("exam", mode === "exam");
  document.getElementById("modalQuizTitle").textContent = q.titre;
  document.getElementById("modalModeDesc").textContent = mode === "exam" ? t("info_exam_modal") : t("info_test_modal");
  document.getElementById("pseudoInput").value = localStorage.getItem("qm_pseudo") || "";
  document.getElementById("launchModal").classList.remove("hidden");
};

function startQuiz(quiz, mode, pseudo) {
  state.play = {
    quiz,
    mode,
    pseudo,
    index: 0,
    score: 0,
    selectedId: null,
    waitingExam: false,
    revealed: false,
    expired: false,
    timeLeft: quiz.tempsParQuestion || 20,
    details: []
  };
  navigate("passage");
  startQuestionTimer();
}

function startQuestionTimer() {
  clearTimers();
  const p = state.play;
  if (!p) return;
  p.timeLeft = p.quiz.tempsParQuestion || 20;
  state.timerId = setInterval(() => {
    if (p.timeLeft > 1) {
      p.timeLeft--;
      const timerEl = document.getElementById("timerDisplay");
      if (timerEl) {
        timerEl.textContent = `⏱️ ${p.timeLeft}s`;
        timerEl.classList.toggle("critical", p.timeLeft <= 5);
      }
    } else {
      p.timeLeft = 0;
      clearTimers();
      p.expired = true;
      validateAnswer(null);
    }
  }, 1000);
}

window.selectOption = (repId) => {
  const p = state.play;
  if (!p || p.waitingExam || p.revealed) return;
  clearTimers();
  p.selectedId = repId;
  validateAnswer(repId);
};

function validateAnswer(repId) {
  const p = state.play;
  const quest = p.quiz.questions[p.index];
  const isOk = repId === quest.bonneReponseId;
  if (isOk) p.score++;

  const chosen = quest.reponses.find(r => r.id === repId);
  const right = quest.reponses.find(r => r.id === quest.bonneReponseId);
  p.details.push({
    enonce: quest.enonce,
    choisie: chosen ? chosen.texte : "Aucune réponse",
    bonne: right ? right.texte : "",
    estCorrecte: isOk
  });

  if (p.mode === "exam") {
    // En Quiz Exam : délai de 1.8 seconde avant l'apparition de la solution
    p.waitingExam = true;
    render();
    state.revealTimeout = setTimeout(() => {
      p.waitingExam = false;
      p.revealed = true;
      render();
    }, 1800);
  } else {
    p.revealed = true;
    render();
  }
}

window.nextStep = () => {
  const p = state.play;
  if (p.index < p.quiz.questions.length - 1) {
    p.index++;
    p.selectedId = null;
    p.waitingExam = false;
    p.revealed = false;
    p.expired = false;
    render();
    startQuestionTimer();
  } else {
    clearTimers();
    const total = p.quiz.questions.length;
    const noteSur20 = Math.round(((p.score / total) * 20) * 10) / 10;
    const taux = Math.round((p.score / total) * 100);
    saveResult({
      id: "res-" + Date.now(),
      quizId: p.quiz.id,
      quizTitre: p.quiz.titre,
      pseudo: p.pseudo,
      mode: p.mode,
      score: p.score,
      total,
      noteSur20,
      taux,
      date: new Date().toLocaleString(),
      details: p.details
    });
    navigate("resultats");
  }
};

function renderPassage(root) {
  const p = state.play;
  if (!p) return navigate("catalogue");
  const quest = p.quiz.questions[p.index];
  const pct = Math.round(((p.index + 1) / p.quiz.questions.length) * 100);
  const letters = ["A", "B", "C", "D"];

  root.innerHTML = `
    <section class="passage-container animate-fade">
      <div class="quiz-topbar">
        <div>
          <span class="mode-pill ${p.mode === "exam" ? "exam" : ""}">${p.mode === "exam" ? "🎓 " + t("mode_exam") : "🧪 " + t("mode_test")}</span>
          <h2 style="margin-top:0.3rem">${p.quiz.titre}</h2>
        </div>
        <div class="hud-stats">
          <div class="score-pill">${p.mode === "test" ? `⭐ ${p.score} / ${p.quiz.questions.length}` : `🔒 ${t("note_a_la_fin")}`}</div>
          <div id="timerDisplay" class="timer-box ${p.timeLeft <= 5 ? "critical" : ""}">⏱️ ${p.timeLeft}s</div>
        </div>
      </div>

      <div class="progress-header">
        <span>${t("question")} ${p.index + 1} / ${p.quiz.questions.length}</span>
        <span>👤 ${p.pseudo}</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

      <div class="question-card animate-fade">
        <h3 class="question-text">${quest.enonce}</h3>
        <div class="options-list">
          ${quest.reponses.map((r, idx) => {
            let cls = "option-btn";
            if (!p.revealed && p.selectedId === r.id) cls += " selected";
            if (p.revealed && r.id === quest.bonneReponseId) cls += " correct";
            if (p.revealed && p.selectedId === r.id && r.id !== quest.bonneReponseId) cls += " wrong";
            return `
              <button class="${cls}" ${p.waitingExam || p.revealed ? "disabled" : ""} onclick="selectOption(${r.id})">
                <span class="opt-letter">${letters[idx]}</span>
                <span class="opt-text">${r.texte}</span>
                ${p.revealed && r.id === quest.bonneReponseId ? "<span>✅</span>" : ""}
                ${p.revealed && p.selectedId === r.id && r.id !== quest.bonneReponseId ? "<span>❌</span>" : ""}
              </button>
            `;
          }).join("")}
        </div>

        ${p.waitingExam ? `
          <div class="exam-suspense-box animate-fade">
            <span class="spinner"></span>
            <span>${t("verification_exam")}</span>
          </div>
        ` : ""}

        ${p.revealed ? `
          <div class="feedback-banner animate-fade ${p.selectedId === quest.bonneReponseId ? "is-ok" : "is-ko"}">
            <div>
              <strong>${p.expired ? "⏰ " + t("temps_ecoule") : p.selectedId === quest.bonneReponseId ? "🎉 " + t("bonne_reponse") : "💡 " + t("mauvaise_reponse")}</strong>
              ${quest.explication ? `<p style="font-size:0.88rem;margin-top:0.25rem">${quest.explication}</p>` : ""}
            </div>
            <button class="btn btn-primary" onclick="nextStep()">
              ${p.index === p.quiz.questions.length - 1 ? t("voir_note") : t("suivant")}
            </button>
          </div>
        ` : ""}
      </div>
    </section>
  `;
}

function renderResultats(root) {
  const res = JSON.parse(localStorage.getItem("qm_last_result") || "null");
  if (!res) return navigate("catalogue");

  root.innerHTML = `
    <section class="results-page animate-fade">
      <div class="score-hero">
        <span class="modal-badge ${res.mode === "exam" ? "exam" : ""}">${res.mode === "exam" ? "🎓 Quiz Exam" : "🧪 Quiz Test"}</span>
        <h2 style="margin-top:0.5rem">${res.quizTitre}</h2>
        <p style="color:var(--text-muted)">👤 ${res.pseudo} • ${res.date}</p>

        <div class="grade-circle ${res.noteSur20 < 10 ? "fail" : ""}">
          <span class="note-big">${res.noteSur20}<small>/20</small></span>
          <span style="font-weight:700;color:var(--text-muted)">${res.score}/${res.total} (${res.taux}%)</span>
        </div>

        <div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="replayLast()">🔄 ${t("rejouer")}</button>
          <button class="btn btn-outline" onclick="navigate('catalogue')">📚 ${t("retour_catalogue")}</button>
        </div>
      </div>

      <h3 style="margin-bottom:0.8rem">📋 ${t("recap_reponses")}</h3>
      ${res.details.map((d, i) => `
        <div class="recap-card ${d.estCorrecte ? "" : "ko"}">
          <div style="display:flex;justify-content:space-between;margin-bottom:0.3rem">
            <strong>Q${i + 1}. ${d.enonce}</strong>
            <span>${d.estCorrecte ? "✅" : "❌"}</span>
          </div>
          <p style="font-size:0.92rem">Votre réponse : <strong>${d.choisie}</strong></p>
          ${!d.estCorrecte ? `<p style="font-size:0.92rem;color:var(--success)">Solution : <strong>${d.bonne}</strong></p>` : ""}
        </div>
      `).join("")}
    </section>
  `;
}

window.replayLast = () => {
  const res = JSON.parse(localStorage.getItem("qm_last_result") || "null");
  if (!res) return;
  const q = getQuizzes().find(x => x.id === res.quizId);
  if (q) startQuiz(q, res.mode, res.pseudo);
};

function renderCreer(root) {
  let qCount = 5;
  const buildQuestionsHTML = (count) => Array.from({ length: count }, (_, i) => `
    <div class="q-builder-card">
      <h4 style="color:var(--primary);margin-bottom:0.8rem">${t("question")} #${i + 1}</h4>
      <div class="field"><label>Énoncé *</label><input type="text" name="enonce_${i}" required /></div>
      <div class="grid-2">
        <div class="field"><label>Choix 1 *</label><input type="text" name="c1_${i}" required /></div>
        <div class="field"><label>Choix 2 *</label><input type="text" name="c2_${i}" required /></div>
        <div class="field"><label>Choix 3 *</label><input type="text" name="c3_${i}" required /></div>
        <div class="field"><label>Choix 4 *</label><input type="text" name="c4_${i}" required /></div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label>Bonne réponse *</label>
          <select name="ok_${i}">
            <option value="1">Choix 1</option><option value="2">Choix 2</option>
            <option value="3">Choix 3</option><option value="4">Choix 4</option>
          </select>
        </div>
        <div class="field"><label>Explication</label><input type="text" name="exp_${i}" /></div>
      </div>
    </div>
  `).join("");

  root.innerHTML = `
    <section class="create-page animate-fade">
      <h2 style="margin-bottom:0.3rem">✍️ ${t("creer_quiz")}</h2>
      <p style="color:var(--text-muted);margin-bottom:1.2rem">Minimum 5 questions avec 4 choix chacune.</p>
      <form id="createForm">
        <div class="meta-card">
          <div class="grid-2">
            <div class="field"><label>Titre *</label><input type="text" id="qTitre" required /></div>
            <div class="field"><label>Catégorie *</label><input type="text" id="qCat" value="Informatique" required /></div>
          </div>
          <div class="field"><label>Description *</label><input type="text" id="qDesc" required /></div>
          <div class="grid-2">
            <div class="field"><label>Difficulté</label><select id="qDiff"><option>Facile</option><option selected>Moyen</option><option>Difficile</option></select></div>
            <div class="field"><label>Temps / question (sec)</label><input type="number" id="qTime" value="20" min="5" max="120" required /></div>
          </div>
        </div>
        <div id="qContainer">${buildQuestionsHTML(qCount)}</div>
        <div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap">
          <button type="button" id="addQBtn" class="btn btn-outline">➕ Ajouter une question</button>
          <button type="submit" class="btn btn-primary">💾 Enregistrer le quiz</button>
        </div>
      </form>
    </section>
  `;

  document.getElementById("addQBtn").addEventListener("click", () => {
    qCount++;
    document.getElementById("qContainer").insertAdjacentHTML("beforeend", buildQuestionsHTML(1).replace(/#1/g, `#${qCount}`).replace(/_0/g, `_${qCount - 1}`));
  });

  document.getElementById("createForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const questions = [];
    for (let i = 0; i < qCount; i++) {
      questions.push({
        id: i + 1,
        enonce: fd.get(`enonce_${i}`),
        reponses: [
          { id: 1, texte: fd.get(`c1_${i}`) },
          { id: 2, texte: fd.get(`c2_${i}`) },
          { id: 3, texte: fd.get(`c3_${i}`) },
          { id: 4, texte: fd.get(`c4_${i}`) }
        ],
        bonneReponseId: Number(fd.get(`ok_${i}`)),
        explication: fd.get(`exp_${i}`) || ""
      });
    }
    const nouveau = {
      id: "custom-" + Date.now(),
      titre: document.getElementById("qTitre").value,
      categorie: document.getElementById("qCat").value,
      description: document.getElementById("qDesc").value,
      difficulte: document.getElementById("qDiff").value,
      tempsParQuestion: Number(document.getElementById("qTime").value),
      questions
    };
    const custom = JSON.parse(localStorage.getItem("qm_custom_quizzes") || "[]");
    custom.push(nouveau);
    localStorage.setItem("qm_custom_quizzes", JSON.stringify(custom));
    navigate("catalogue");
  });
}

function renderHistorique(root) {
  const hist = getHistory();
  root.innerHTML = `
    <section class="history-page animate-fade">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.4rem">
        <h2>📜 ${t("nav_historique")}</h2>
        ${hist.length ? `<button class="btn btn-danger" onclick="localStorage.removeItem('qm_history');render()">🗑️ ${t("effacer_historique")}</button>` : ""}
      </div>
      ${hist.length === 0 ? `<div class="meta-card" style="text-align:center"><p style="margin-bottom:1rem">${t("historique_vide")}</p><button class="btn btn-primary" onclick="navigate('catalogue')">${t("explorer_catalogue")}</button></div>` :
        hist.map(h => `
          <div class="hist-item">
            <div>
              <span class="modal-badge ${h.mode === "exam" ? "exam" : ""}">${h.mode === "exam" ? "🎓 Exam" : "🧪 Test"}</span>
              <h4 style="margin:0.3rem 0">${h.quizTitre}</h4>
              <small style="color:var(--text-muted)">👤 ${h.pseudo} • 📅 ${h.date}</small>
            </div>
            <div style="text-align:end">
              <strong style="font-size:1.3rem;color:var(--primary)">${h.noteSur20}/20</strong><br/>
              <small>${h.score}/${h.total} (${h.taux}%)</small>
            </div>
          </div>
        `).join("")}
    </section>
  `;
}

// Global listeners
document.querySelectorAll("[data-nav]").forEach(el => {
  el.addEventListener("click", (e) => { e.preventDefault(); navigate(el.dataset.nav); });
});

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    localStorage.setItem("qm_lang", state.lang);
    applyThemeAndLang();
    render();
  });
});

document.getElementById("themeToggle").addEventListener("click", () => {
  state.dark = !state.dark;
  localStorage.setItem("qm_dark", String(state.dark));
  applyThemeAndLang();
});

document.getElementById("cancelLaunchBtn").addEventListener("click", () => {
  document.getElementById("launchModal").classList.add("hidden");
});

document.getElementById("confirmLaunchBtn").addEventListener("click", () => {
  if (!state.pendingLaunch) return;
  const pseudo = document.getElementById("pseudoInput").value.trim() || "Étudiant";
  localStorage.setItem("qm_pseudo", pseudo);
  document.getElementById("launchModal").classList.add("hidden");
  startQuiz(state.pendingLaunch.quiz, state.pendingLaunch.mode, pseudo);
});

applyThemeAndLang();
render();
