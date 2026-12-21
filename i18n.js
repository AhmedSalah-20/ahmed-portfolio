/* Language (EN/FR) + theme (dark/light) switching.
   English is the source text in index.html; French is applied at runtime
   by replacing text nodes / attributes that appear in the dictionary below. */
(function () {
  'use strict';

  var FR = {
    // preloader / nav
    'Loading portfolio_': 'Chargement du portfolio_',
    'About': 'À propos', 'Experience': 'Expérience', 'Education': 'Formation',
    'Skills': 'Compétences', 'Certifications': 'Certifications', 'Projects': 'Projets', 'Contact': 'Contact',

    // hero
    'Data Science & AI Engineering Student': 'Étudiant ingénieur en Data Science & IA',
    'Download CV': 'Télécharger le CV',
    'Get in Touch': 'Me contacter',
    'Internships': 'Stages',
    'Technologies': 'Technologies',

    // about
    'Who I Am': 'Qui suis-je',
    'About Me': 'À propos de moi',
    "I'm a": 'Je suis',
    '3rd-year engineering student in Data Science & Artificial Intelligence': 'étudiant en 3ᵉ année du cycle ingénieur en Data Science & Intelligence Artificielle',
    'at Tek-up University, passionate about AI, Data Science and data analysis.': 'à Tek-up University, passionné par l\'IA, la Data Science et l\'analyse de données.',
    'Motivated and equipped with solid development and data skills, I thrive at the intersection of code and insight.': 'Motivé et doté de solides compétences en développement et en données, j\'évolue à l\'intersection du code et de l\'analyse.',
    "I'm": 'Je suis',
    'actively looking for a 6-month PFE internship': 'activement à la recherche d\'un stage PFE de 6 mois',
    'Turning raw data into actionable insight.': 'Transformer des données brutes en informations exploitables.',
    'Full Stack Development': 'Développement Full Stack',
    'Building robust end-to-end applications.': 'Création d\'applications robustes de bout en bout.',
    'From data to deployment.': 'De la donnée au déploiement.',
    'LLMs & Generative AI': 'LLM & IA générative',
    'Building AI-powered assistants.': 'Conception d\'assistants basés sur l\'IA.',

    // experience
    'Work History': 'Parcours professionnel',
    'Jun 2026 — Aug 2026': 'Juin 2026 — Août 2026',
    'Feb 2024 — Jun 2024': 'Févr. 2024 — Juin 2024',
    'Aug 2022 — Sep 2022': 'Août 2022 — Sept. 2022',
    'LLM Engineer Intern': 'Stagiaire LLM Engineer',
    'Ooredoo Tunisia — Internship': 'Ooredoo Tunisie — Stage',
    'Designed a modular, reusable framework for fine-tuning open-source language models (PEFT), covering data processing, training, evaluation and deployment.': 'Conception d\'un framework modulaire et réutilisable pour le fine-tuning de modèles de langage open source (PEFT), couvrant le traitement des données, l\'entraînement, l\'évaluation et le déploiement.',
    'Integrated experiment tracking, automatic hyperparameter optimization and a benchmarking pipeline, automated with Docker and GitHub Actions, and delivered a ready-to-use template repository.': 'Intégration du suivi des expériences, de l\'optimisation automatique des hyperparamètres et d\'un pipeline de benchmarking, avec automatisation via Docker et GitHub Actions, et livraison d\'un dépôt template prêt à l\'emploi.',
    'End-to-end validation on a real use case: fine-tuning a voice chatbot in Tunisian Darja, including building the conversational dataset in ChatML format.': 'Validation de bout en bout sur un cas réel : fine-tuning d\'un chatbot vocal en darja tunisienne, avec construction du jeu de données conversationnel au format ChatML.',
    'End-of-Studies Project (Licence)': 'Projet de fin d\'études (Licence)',
    'Ooredoo Tunisia — Intern': 'Ooredoo Tunisie — Stagiaire',
    'Developed a web application for the management of an offer (Familia), using SpringBoot for the backend, Angular for the frontend, and MySQL for data persistence.': 'Développement d\'une application web de gestion d\'une offre (Familia), avec SpringBoot côté backend, Angular côté frontend et MySQL pour la persistance des données.',
    "Workers' Internship": 'Stage ouvrier',
    'Tunisie Telecom — Internship': 'Tunisie Telecom — Stage',
    'Installation and maintenance of fiber-optic networks, and technical support.': 'Installation et maintenance de réseaux fibre optique, support technique.',

    // education
    'Academic Background': 'Parcours académique',
    'Engineering Degree in Data Science & Artificial Intelligence': 'Diplôme d\'ingénieur en Sciences des Données et Intelligence Artificielle',
    "Bachelor's in Computer Systems Engineering: Computer Networks": 'Licence en Ingénierie des Systèmes Informatiques : Réseaux Informatiques',
    'Baccalaureate in Technical Sciences': 'Baccalauréat en Sciences Techniques',
    'Gafsa Youth City High School': 'Lycée de la Cité des Jeunes de Gafsa',

    // skills
    'What I Work With': 'Mes outils',
    'Frameworks & Languages': 'Frameworks & Langages',
    'Data & Databases': 'Données & Bases de données',
    'Machine Learning & AI': 'Machine Learning & IA',
    'MLOps, Tools & Platforms': 'MLOps, Outils & Plateformes',

    // certifications & languages
    'Credentials': 'Accréditations',
    'Certifications & Languages': 'Certifications & Langues',
    'July 2026': 'Juillet 2026',
    'November 2023': 'Novembre 2023',
    'Click to view certificate': 'Cliquez pour voir le certificat',
    'Languages': 'Langues',
    'Arabic — Native': 'Arabe — Langue maternelle',
    'French — Fluent': 'Français — Courant',
    'English — Fluent': 'Anglais — Courant',
    'PCAP certificate': 'Certificat PCAP',
    'Security, Compliance, and Identity Fundamentals certificate': 'Certificat Security, Compliance, and Identity Fundamentals',
    'Azure Fundamentals certificate': 'Certificat Azure Fundamentals',
    'Azure AI Fundamentals certificate': 'Certificat Azure AI Fundamentals',

    // projects
    'Selected Work': 'Réalisations',
    '01 / PROJECT': '01 / PROJET', '02 / PROJECT': '02 / PROJET', '03 / PROJECT': '03 / PROJET',
    '04 / PROJECT': '04 / PROJET', '05 / PROJECT': '05 / PROJET',
    'Click to preview screenshots': 'Cliquez pour voir les captures d\'écran',
    'A modular, reusable framework for fine-tuning open-source language models (PEFT), covering data processing, training, evaluation and deployment. It integrates experiment tracking, automatic hyperparameter optimization and a benchmarking pipeline, automated with Docker and GitHub Actions, and is delivered as a ready-to-use template repository. Validated end-to-end on a real use case: fine-tuning a voice chatbot in Tunisian Darja, with the conversational dataset built in ChatML format.':
      'Un framework modulaire et réutilisable pour le fine-tuning de modèles de langage open source (PEFT), couvrant le traitement des données, l\'entraînement, l\'évaluation et le déploiement. Il intègre le suivi des expériences, l\'optimisation automatique des hyperparamètres et un pipeline de benchmarking, automatisés avec Docker et GitHub Actions, et il est livré sous forme de dépôt template prêt à l\'emploi. Validé de bout en bout sur un cas réel : fine-tuning d\'un chatbot vocal en darja tunisienne, avec construction du jeu de données conversationnel au format ChatML.',
    'E-commerce AI Assistant — LLM, RAG & Text-to-SQL': 'Assistant IA e-commerce — LLM, RAG & Text-to-SQL',
    'An assistant that answers in natural language from a sales database and policy documents. Orchestrated with LangChain and LangGraph, with MCP tools and secure, read-only SQL query generation. Includes semantic search (RAG) and a comparison of routers — including a fine-tuned DistilBERT — with system evaluation. Exposed through a FastAPI API and a Streamlit web interface.':
      'Un assistant qui répond en langage naturel à partir d\'une base de ventes et de documents de politique. Orchestration avec LangChain et LangGraph, outils MCP et génération de requêtes SQL sécurisées en lecture seule. Recherche sémantique (RAG) et comparaison de routeurs, dont un DistilBERT affiné, avec évaluation du système. API FastAPI et interface web Streamlit.',
    'Thesis Management System': 'Système de gestion des soutenances',
    'Web application for managing thesis submissions featuring a role-based login system, full CRUD operations, and an intuitive admin dashboard.':
      'Application web de gestion des mémoires, avec authentification basée sur les rôles, opérations CRUD et tableau de bord administrateur.',
    'Familia Offer Management System': 'Système de gestion de l\'offre Familia',
    'Enterprise management system for the Familia offer at Ooredoo Tunisia — developed as a final-year project with a modern microservice-inspired architecture.':
      'Système de gestion d\'entreprise pour l\'offre Familia chez Ooredoo Tunisie — développé dans le cadre du projet de fin d\'études, avec une architecture moderne inspirée des microservices.',
    'Dbara — Tunisian Cuisine Platform': 'Dbara — Plateforme de cuisine tunisienne',
    'A full-featured social platform celebrating Tunisian cuisine, connecting chefs, nutritionists, and food lovers. Features recipe sharing, AI-powered nutritional analysis, and a Gemini-powered nutrition chatbot.':
      'Une plateforme sociale complète dédiée à la cuisine tunisienne, qui réunit chefs, nutritionnistes et amateurs de cuisine. Partage de recettes, analyse nutritionnelle assistée par l\'IA et chatbot nutritionnel basé sur Gemini AI.',

    // contact
    "Let's Talk": 'Parlons-en',
    'Ready to collaborate?': 'Prêt à collaborer ?',
    "Whether it's a project, an opportunity, or just a conversation about data and tech — feel free to reach out.":
      'Qu\'il s\'agisse d\'un projet, d\'une opportunité ou simplement d\'une discussion autour de la data et de la tech, n\'hésitez pas à me contacter.',
    'Ariana, Tunisia': 'Ariana, Tunisie',
    'Your Name': 'Votre nom',
    'Email Address': 'Adresse e-mail',
    'Message': 'Message',
    'John Doe': 'Jean Dupont',
    'john@example.com': 'jean@exemple.com',
    'Tell me about your project...': 'Parlez-moi de votre projet...',
    'Send Message': 'Envoyer le message',
    "✓ Message sent successfully. I'll get back to you soon!": '✓ Message envoyé avec succès. Je vous répondrai très bientôt !',

    // footer / a11y
    '. All rights reserved.': '. Tous droits réservés.',
    'Designed & Built by': 'Conçu & développé par',
    'Toggle menu': 'Ouvrir / fermer le menu',
    'Back to top': 'Retour en haut'
  };

  var TYPED = {
    en: ['LLM Engineer', 'Data Science & AI Engineering Student', 'Full Stack Developer', 'Looking for a 6-month PFE internship'],
    fr: ['Ingénieur LLM', 'Étudiant ingénieur en Data Science & IA', 'Développeur Full Stack', 'À la recherche d\'un stage PFE de 6 mois']
  };

  var META_DESC = {
    en: 'Portfolio of Ahmed Amine Salah — Data Science & AI Engineering student, LLM Engineer intern, looking for a 6-month PFE internship.',
    fr: 'Portfolio d\'Ahmed Amine Salah — étudiant ingénieur en Data Science & IA, stagiaire LLM Engineer, à la recherche d\'un stage PFE de 6 mois.'
  };

  var ATTRS = ['placeholder', 'alt', 'aria-label'];
  var orig = new WeakMap();      // text node -> original English text
  var origAttr = new WeakMap();  // element -> { attr: original }
  var typed = null;

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function walk(root, fn) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        return (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var n; while ((n = w.nextNode())) fn(n);
  }

  function translateTextNodes(lang) {
    walk(document.body, function (n) {
      if (!orig.has(n)) {
        if (!norm(n.nodeValue)) return;
        orig.set(n, n.nodeValue);
      }
      var src = orig.get(n);
      if (lang === 'en') { n.nodeValue = src; return; }
      var key = norm(src);
      if (Object.prototype.hasOwnProperty.call(FR, key)) {
        var lead = src.match(/^\s*/)[0], trail = src.match(/\s*$/)[0];
        n.nodeValue = lead + FR[key] + trail;
      }
    });
  }

  function translateAttrs(lang) {
    document.querySelectorAll('[placeholder],[alt],[aria-label]').forEach(function (el) {
      var store = origAttr.get(el) || {};
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        if (!(a in store)) store[a] = el.getAttribute(a);
        var v = store[a];
        el.setAttribute(a, (lang === 'fr' && FR[norm(v)]) ? FR[norm(v)] : v);
      });
      origAttr.set(el, store);
    });
  }

  function initTyped(lang) {
    if (typeof Typed === 'undefined' || !document.getElementById('typed-text')) return;
    if (typed) typed.destroy();
    document.getElementById('typed-text').textContent = '';
    typed = new Typed('#typed-text', {
      strings: TYPED[lang], typeSpeed: 55, backSpeed: 35, backDelay: 1800, loop: true
    });
  }

  function setLang(lang, first) {
    document.documentElement.lang = lang;
    translateTextNodes(lang);
    translateAttrs(lang);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.content = META_DESC[lang];
    var lbl = document.getElementById('langLabel');
    if (lbl) lbl.textContent = lang === 'fr' ? 'EN' : 'FR';
    var tt = document.getElementById('themeToggle');
    if (tt) tt.title = lang === 'fr' ? 'Clair / Sombre' : 'Light / Dark';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    initTyped(lang);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var ic = document.getElementById('themeIcon');
    if (ic) ic.className = 'fas ' + (theme === 'light' ? 'fa-moon' : 'fa-sun');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = theme === 'light' ? '#f4f7fb' : '#0e131c';
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    var lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
    var theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

    // The copyright year is filled in by the page script; make sure it exists before we index text nodes.
    var y = document.getElementById('current-year');
    if (y && !y.textContent) y.textContent = new Date().getFullYear();

    setTheme(theme);
    setLang(lang, true);

    document.getElementById('langToggle').addEventListener('click', function () {
      setLang(document.documentElement.lang === 'fr' ? 'en' : 'fr');
    });
    document.getElementById('themeToggle').addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
  });
})();
