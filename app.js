/* ====== CONFIGURATION : renseigne tes coordonnées ici ====== */
var CONFIG = {
  email: "candaw16@gmail.com",      // ex: "toi@gmail.com"  → le formulaire ouvrira ton application mail
  whatsapp: "221783060776",   // ex: "221770000000"   (indicatif sans +) → utilisé si l'email est vide
  linkedin: "",   // ex: "https://www.linkedin.com/in/ton-profil"
  github: "https://github.com/joyyboyy11"
};
/* =========================================================== */

var L = {
fr: {
  kicker: "Développeur Front End & Mobile",
  lead: "Étudiant en double Licence 3 (Informatique de Gestion et Développement d’Applications), je conçois des interfaces web et mobiles responsives et des projets complets connectés à des bases de données. Je recherche un stage ou un emploi de développeur front end.",
  cta1: "Voir mes projets", cta2: "Me contacter", cv: "Télécharger mon CV",
  f1: "Dakar · Thiès, Sénégal", f2: "ENSUP AFRIQUE · UN-CHK", f3: "Disponible immédiatement",
  nav: ["À propos", "Parcours", "Compétences", "Projets", "Contact"],
  h_about: "À propos", h_path: "Parcours", h_skills: "Compétences", h_proj: "Projets", h_contact: "Contact",
  about1: "Je suis basé entre Dakar et Thiès et je prends en charge tout le cycle d’un produit : conception, développement, base de données et déploiement, sur le web, Android et desktop.",
  about2: "Mes centres d’intérêt : le développement de jeux, le e-commerce mode et streetwear, et le code créatif. J’aime transformer des besoins locaux en produits concrets pour le Sénégal. Hors écran : football et voyages.",
  stats: [["11", "projets réalisés"], ["4", "plateformes"], ["2 × L3", "ENSUP AFRIQUE · UN-CHK"], ["B1", "Anglais"]],
  path: [
    ["2022", "Baccalauréat", "Académie Privée des Sciences et des Lettres, Thiès."],
    ["Depuis 2023", "Licence 3 Informatique de Gestion", "ENSUP AFRIQUE, Dakar."],
    ["Depuis 2023", "Licence 3 Informatique, Développement d’Applications", "Université Numérique Cheikh Hamidou Kane, Thiès."],
    ["Premiers pas", "Sites vitrines et associatifs", "Sites WordPress et web pour des associations et des boutiques (UDUS, Espoir de la Rue, Yacineshoes, AutoPro 4x4)."],
    ["Projets académiques", "Android, jeu vidéo et desktop", "Edusen (Android), Dakar Arena (Unity 6) et une application de gestion hospitalière (Python)."],
    ["E-commerce & Firebase", "Boutiques en ligne", "MobileShop Pro, Sassoum Radiance, Baya by Nour et Théopicture, avec Firebase, Cloudinary et espace admin."],
    ["Entrepreneuriat", "Talent’Up SN", "Plateforme talents et entreprises : prototype web et Android, business plan, étude de marché."],
    ["Projet de fin de cycle", "Continua", "Application mobile de suivi de traitement pour patients chroniques."]
  ],
  sk: ["Web", "Mobile", "Jeu & créatif", "Outils & systèmes"],
  all: "Tous", web: "Web", mobile: "Mobile", game: "Jeu", desktop: "Desktop",
  more: "Voir le détail →", role: "Rôle", stack: "Technologies", feat: "Points clés", site: "Voir le site en ligne →", code: "Voir le code sur GitHub →",
  contact_p: "Un projet, une collaboration ou une opportunité de stage ? Écris-moi, je réponds rapidement.",
  foot_p: "Développeur Front End & Mobile. Je transforme des idées en applications utiles, du design au déploiement.", avail: "Disponible pour un stage ou un emploi", foot_contact: "Contact", totop: "Retour en haut",
  l_name: "Nom", l_email: "Email", l_msg: "Message", send: "Envoyer le message",
  err: "Merci de remplir tous les champs correctement.",
  ok: "Ton application s’ouvre pour envoyer le message.",
  nocfg: "Le contact n’est pas encore configuré : renseigne ton email ou ton WhatsApp dans app.js (CONFIG)."
},
en: {
  kicker: "Front-end & mobile developer",
  lead: "Dual third-year student (Business Computing and Application Development) building responsive web and mobile interfaces and complete database-driven projects. I’m looking for a front-end developer internship or job.",
  cta1: "See my projects", cta2: "Contact me", cv: "Download my CV",
  f1: "Dakar · Thiès, Senegal", f2: "ENSUP AFRIQUE · UN-CHK", f3: "Available immediately",
  nav: ["About", "Journey", "Skills", "Projects", "Contact"],
  h_about: "About", h_path: "Journey", h_skills: "Skills", h_proj: "Projects", h_contact: "Contact",
  about1: "I’m based between Dakar and Thiès and handle a product’s full cycle: design, development, database and deployment, on the web, Android and desktop.",
  about2: "I’m into game development, fashion and streetwear e-commerce, and creative coding. I like turning local needs into real products for Senegal. Off screen: football and travel.",
  stats: [["11", "projects built"], ["4", "platforms"], ["2 × L3", "ENSUP AFRIQUE · UN-CHK"], ["B1", "English"]],
  path: [
    ["2022", "High school diploma (Baccalauréat)", "Académie Privée des Sciences et des Lettres, Thiès."],
    ["Since 2023", "Bachelor’s year 3, Business Computing", "ENSUP AFRIQUE, Dakar."],
    ["Since 2023", "Bachelor’s year 3, Computer Science, Application Development", "Université Numérique Cheikh Hamidou Kane, Thiès."],
    ["First steps", "Showcase and nonprofit sites", "WordPress and web sites for associations and shops (UDUS, Espoir de la Rue, Yacineshoes, AutoPro 4x4)."],
    ["Academic projects", "Android, game and desktop", "Edusen (Android), Dakar Arena (Unity 6) and a hospital management app (Python)."],
    ["E-commerce & Firebase", "Online shops", "MobileShop Pro, Sassoum Radiance, Baya by Nour and Théopicture, with Firebase, Cloudinary and an admin area."],
    ["Entrepreneurship", "Talent’Up SN", "Talent and company platform: web and Android prototype, business plan, market study."],
    ["Final-year project", "Continua", "Mobile app for treatment tracking for chronic-disease patients."]
  ],
  sk: ["Web", "Mobile", "Games & creative", "Tools & systems"],
  all: "All", web: "Web", mobile: "Mobile", game: "Game", desktop: "Desktop",
  more: "View details →", role: "Role", stack: "Stack", feat: "Highlights", site: "View live site →", code: "View code on GitHub →",
  contact_p: "Got a project, a collaboration or an internship opportunity? Write to me, I reply quickly.",
  foot_p: "Front-end & mobile developer. I turn ideas into useful applications, from design to deployment.", avail: "Open to an internship or a job", foot_contact: "Contact", totop: "Back to top",
  l_name: "Name", l_email: "Email", l_msg: "Message", send: "Send message",
  err: "Please fill in all fields correctly.",
  ok: "Your app is opening to send the message.",
  nocfg: "Contact isn’t configured yet: set your email or WhatsApp in app.js (CONFIG)."
}};

var SK = [["HTML / CSS", "JavaScript", "PHP", "Firebase", "Firestore", "Cloudinary"], ["Java", "Android Studio", "React Native", "Room", "SQLite"], ["Unity 6", "C#", "pygame", "Python", "Tkinter"], ["VS Code", "Linux", "WAMP", "Cisco Packet Tracer", "VMware", "MS Office", "Figma", "Git / GitHub", "GLPI", "Windows Server / AD"]];

var P = [
{k:"arena", n:"Dakar Arena", c:"game", t:["Unity 6","C#","FSM AI"],
 fr:{d:"Jeu de combat 2D développé pour une soutenance académique.", r:"Co-développeur : gameplay et intelligence artificielle", f:["Contrôleur de joueur et IA à machine à états finis","Gestionnaire de jeu, GDD et rapport complet","Tableau Kanban et script de présentation"]},
 en:{d:"2D fighting game built for an academic defense.", r:"Co-developer: gameplay and artificial intelligence", f:["Player controller and finite-state-machine AI","Game manager, GDD and full project report","Kanban board and presentation script"]}},
{k:"continua", n:"Continua", c:"mobile", t:["React Native","Expo","SQLite"],
 fr:{d:"Application de suivi de traitement pour patients atteints de maladies chroniques au Sénégal (diabète, hypertension, maladies rénales). Projet de fin de cycle.", r:"Développeur, en binôme", f:["Rappels de traitement par notifications et synthèse vocale","Profil santé d’urgence","11 écrans, données stockées localement"]},
 en:{d:"Treatment tracking app for patients with chronic diseases in Senegal (diabetes, hypertension, kidney disease). Final-year project.", r:"Developer, in a pair", f:["Treatment reminders via notifications and speech synthesis","Emergency health profile","11 screens, data stored locally"]}},
{k:"edusen", n:"Edusen", c:"mobile", t:["Java","Room","Navigation Component"],
 fr:{d:"Application Android de gestion de formation, projet de fin de module.", r:"Développeur", f:["Inscription avec choix de formation et validations","Emploi du temps et notes","Espace administrateur et notifications simulées"]},
 en:{d:"Android training-management app, end-of-module project.", r:"Developer", f:["Sign-up with course selection and validation","Timetable and grades","Admin area and simulated notifications"]}},
{k:"talent", n:"Talent’Up SN", c:"web", t:["Firebase","Firestore","Android (Java)"], u:"https://joyyboyy11.github.io/Talent-up_SN/index.html", g:"https://github.com/joyyboyy11/Talent-up_SN",
 fr:{d:"Plateforme de recrutement et d’employabilité pour jeunes diplômés, avec abonnements entreprises.", r:"Développeur web & Android", f:["CVthèque et présélection RH (compétences et profil)","Règles de sécurité Firestore et hébergement Firebase","Business plan et étude de marché menés avec l’équipe"]},
 en:{d:"Recruitment and employability platform for young graduates, with company subscriptions.", r:"Web & Android developer", f:["CV database and HR pre-screening (skills and profile)","Firestore security rules and Firebase hosting","Business plan and market study led with the team"]}},
{k:"allo", n:"Allô Dakar", c:"mobile", t:["Firebase","Android","Figma"],
 fr:{d:"Application de réservation de trajets interurbains.", r:"Conception UI (Figma) et développement", f:["Maquettes Figma détaillées écran par écran","Backend Firebase","Réservation de trajets entre villes"]},
 en:{d:"Inter-city ride booking app.", r:"UI design (Figma) and development", f:["Detailed screen-by-screen Figma mockups","Firebase backend","Ride booking between cities"]}},
{k:"hop", n:"Gestion Hôpital", c:"desktop", t:["Python","Tkinter","SQLite"],
 fr:{d:"Application desktop de gestion hospitalière.", r:"Développeur", f:["Cinq écrans : connexion, tableau de bord, patients, rendez-vous, dossiers","Persistance SQLite via un module partagé","Interface redessinée avec listes déroulantes"]},
 en:{d:"Desktop hospital management application.", r:"Developer", f:["Five screens: login, dashboard, patients, appointments, records","SQLite persistence through a shared module","Redesigned interface with dropdowns"]}},
{k:"mobile", n:"MobileShop Pro", c:"web", t:["Firebase Auth","Firestore","JavaScript"],
 fr:{d:"Boutique de smartphones premium à Dakar.", r:"Conception et développement", f:["Panier persistant et page panier dédiée","Commande via WhatsApp","Administration protégée"]},
 en:{d:"Premium smartphone store in Dakar.", r:"Design and development", f:["Persistent cart and dedicated cart page","WhatsApp checkout","Protected administration"]}},
{k:"sassoum", n:"Sassoum Radiance", c:"web", t:["Firestore","Cloudinary","JavaScript"], g:"https://github.com/joyyboyy11/SassoumRadiance",
 fr:{d:"Marque de mode et de soins de la peau à Dakar.", r:"Conception et développement", f:["Envoi d’images avec Cloudinary","Choix de taille, thème clair/sombre, menu burger","Panneau admin synchronisé"]},
 en:{d:"Fashion and skincare brand in Dakar.", r:"Design and development", f:["Image uploads with Cloudinary","Size picker, light/dark theme, burger menu","Synced admin panel"]}},
{k:"baya", n:"Baya by Nour", c:"web", t:["HTML/CSS/JS","Firebase"], g:"https://github.com/joyyboyy11/Baya_Nour",
 fr:{d:"Boutique en ligne d’une créatrice de baya, identité bordeaux et or.", r:"Conception et développement", f:["Boutique par catégories et panier","Paiement Wave ou à la livraison","Espace admin séparé (Firebase Auth)"]},
 en:{d:"Online shop for a baya designer, burgundy and gold identity.", r:"Design and development", f:["Shop by category and cart","Wave or cash-on-delivery payment","Separate admin area (Firebase Auth)"]}},
{k:"vote", n:"Scrutin eVote", c:"web", t:["Firebase","JavaScript","GitHub Pages"],
 fr:{d:"Plateforme de vote électronique.", r:"Développeur", f:["Identification des électeurs et bulletin","Tableau de bord admin et résultats en temps réel","Règles de sécurité Firestore"]},
 en:{d:"Electronic voting platform.", r:"Developer", f:["Voter identification and ballot","Admin dashboard and real-time results","Firestore security rules"]}},
{k:"teo", n:"Théopicture", c:"web", t:["Firestore","Cloudinary","JavaScript"], u:"https://joyyboyy11.github.io/Theopicture/", g:"https://github.com/joyyboyy11/Theopicture",
 fr:{d:"Site d’une activité de photographie.", r:"Conception et développement", f:["Réservations Firestore et redirection WhatsApp","Galerie en mosaïque avec lightbox","Tableau de bord admin"]},
 en:{d:"Website for a photography business.", r:"Design and development", f:["Firestore bookings and WhatsApp redirect","Masonry gallery with lightbox","Admin dashboard"]}}
];

var lang = "fr", cat = "all";
try { var s = localStorage.getItem("lang"); if (s === "en" || s === "fr") lang = s; } catch (e) {}
var $ = function (id) { return document.getElementById(id); };
function chips(a) { return a.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join(""); }

function render() {
  var d = L[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = d[e.dataset.t]; });
  $("lang").textContent = lang === "fr" ? "EN" : "FR";
  $("nav").innerHTML = ["about", "path", "skills", "projects", "contact"].map(function (h, i) { return '<a href="#' + h + '">' + d.nav[i] + '</a>'; }).join("");
  $("stats").innerHTML = d.stats.map(function (s) { return '<div class="stat"><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join("");
  $("tl").innerHTML = d.path.map(function (p) { return '<li><small>' + p[0] + '</small><h3>' + p[1] + '</h3><p>' + p[2] + '</p></li>'; }).join("");
  $("skgrid").innerHTML = SK.map(function (a, i) { return '<div class="sk"><h3>' + d.sk[i] + '</h3>' + chips(a) + '</div>'; }).join("");
  $("filters").innerHTML = ["all", "web", "mobile", "game", "desktop"].map(function (c) { return '<button class="f' + (c === cat ? " on" : "") + '" data-c="' + c + '">' + d[c] + '</button>'; }).join("");
  document.querySelectorAll(".f").forEach(function (b) { b.onclick = function () { cat = b.dataset.c; render(); }; });
  $("grid").innerHTML = P.map(function (p, i) { return { p: p, i: i }; })
    .filter(function (o) { return cat === "all" || o.p.c === cat; })
    .map(function (o) {
      return '<button class="card" data-i="' + o.i + '"><span class="tag">' + d[o.p.c] + '</span><h3>' + o.p.n + '</h3><p>' + o.p[lang].d + '</p><div>' + chips(o.p.t) + '</div><span class="more">' + d.more + '</span></button>';
    }).join("");
  document.querySelectorAll(".card").forEach(function (b) { b.onclick = function () { openProject(+b.dataset.i); }; });
  mark();
  var ln = [];
  if (CONFIG.email) ln.push('<a href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a>');
  if (CONFIG.whatsapp) ln.push('<a href="https://wa.me/' + CONFIG.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (CONFIG.linkedin) ln.push('<a href="' + CONFIG.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>');
  if (CONFIG.github) ln.push('<a href="' + CONFIG.github + '" target="_blank" rel="noopener">GitHub</a>');
  var lis = ln.map(function (l) { return "<li>" + l + "</li>"; }).join("");
  $("links").innerHTML = lis;
  $("flinks").innerHTML = lis;
}

function openProject(i) {
  var p = P[i], d = L[lang], x = p[lang];
  $("dbody").innerHTML = '<span class="chip">' + d[p.c] + '</span><h3>' + p.n + '</h3><p>' + x.d + '</p>' +
    '<h4>' + d.role + '</h4><p>' + x.r + '</p><h4>' + d.stack + '</h4><div>' + chips(p.t) + '</div>' +
    '<h4>' + d.feat + '</h4><ul>' + x.f.map(function (f) { return "<li>" + f + "</li>"; }).join("") + '</ul>' +
    (p.u ? '<p><a href="' + p.u + '" target="_blank" rel="noopener">' + d.site + '</a></p>' : "") +
    (p.g ? '<p><a href="' + p.g + '" target="_blank" rel="noopener">' + d.code + '</a></p>' : "");
  $("dlg").showModal();
}
$("dx").onclick = function () { $("dlg").close(); };
$("dlg").addEventListener("click", function (e) { if (e.target === $("dlg")) $("dlg").close(); });

$("lang").onclick = function () {
  lang = lang === "fr" ? "en" : "fr";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  render();
};

$("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target, d = L[lang], st = $("status"), ok = true;
  ["name", "email", "msg"].forEach(function (n) {
    var el = f.elements[n], v = el.value.trim();
    var bad = !v || (n === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
    el.classList.toggle("err", bad); if (bad) ok = false;
  });
  if (!ok) { st.textContent = d.err; return; }
  var body = f.elements.msg.value.trim() + "\n\n— " + f.elements.name.value.trim() + " (" + f.elements.email.value.trim() + ")";
  var subject = "Portfolio · " + f.elements.name.value.trim();
  if (CONFIG.email) {
    window.location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  } else if (CONFIG.whatsapp) {
    window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(body), "_blank");
  } else { st.textContent = d.nocfg; return; }
  st.textContent = d.ok; f.reset();
});

function paintTheme() {
  var light = document.documentElement.dataset.theme === "light";
  var sun = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var moon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  $("theme").innerHTML = light ? moon : sun;
  $("theme").title = light ? "Mode sombre / Dark mode" : "Mode clair / Light mode";
}
$("theme").onclick = function () {
  var t = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) {}
  paintTheme();
};
paintTheme();

var cur = "home";
function mark() {
  document.querySelectorAll("#nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + cur); });
}
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (e.isIntersecting) { cur = e.target.id; mark(); } });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["home", "about", "path", "skills", "projects", "contact"].forEach(function (id) { io.observe($(id)); });
}
render();
