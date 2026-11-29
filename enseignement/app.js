{
const S = window.SITE, E = S.enseignant, EC = S.ecole;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = id => document.getElementById(id);
const mois = ["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const fdate = d => { if (!d) return "—"; const [y,m,j] = d.split("-").map(Number); return `${j} ${mois[m-1]} ${y}`; };
const today = () => new Date().toISOString().slice(0,10);
const tdUrl = (c,t) => S.baseUrl + "#" + c.id + "-" + t.id;

const toast = msg => { const t = $("toast"); t.textContent = msg; t.classList.add("on"); setTimeout(()=>t.classList.remove("on"), 1800); };
const copy = async (txt, msg) => { try { await navigator.clipboard.writeText(txt); toast(msg); } catch { toast("Copie impossible, sélectionnez le texte"); } };

const illu = `<svg class="illu" viewBox="0 0 380 260" role="img" aria-label="Une fiche de TD avec un QR code qui renvoie vers le téléphone de l'étudiant">
<rect x="34" y="28" width="190" height="226" rx="6" fill="#06335c"/>
<rect x="24" y="18" width="190" height="226" rx="6" fill="#fff"/>
<rect x="24" y="18" width="190" height="34" rx="6" fill="#e8eef6"/><rect x="24" y="44" width="190" height="8" fill="#e8eef6"/>
<rect x="40" y="29" width="70" height="10" rx="3" fill="#0b4f8a"/>
${[70,86,102,118].map((y,i)=>`<rect x="40" y="${y}" width="${[150,128,140,96][i]}" height="7" rx="3" fill="#c9d3e0"/>`).join("")}
${[146,162,178].map((y,i)=>`<rect x="40" y="${y}" width="${[90,104,70][i]}" height="7" rx="3" fill="#dfe5ee"/>`).join("")}
<g transform="translate(150 186)"><rect width="50" height="50" fill="#10131a"/>
${[[4,4],[30,4],[4,30]].map(([x,y])=>`<rect x="${x}" y="${y}" width="16" height="16" fill="#fff"/><rect x="${x+4}" y="${y+4}" width="8" height="8" fill="#10131a"/>`).join("")}
${[[26,26],[34,30],[40,38],[30,40],[24,34],[40,26]].map(([x,y])=>`<rect x="${x}" y="${y}" width="5" height="5" fill="#fff"/>`).join("")}</g>
<path d="M208 208 C 250 210, 262 150, 282 128" fill="none" stroke="#ff5a65" stroke-width="2.5" stroke-dasharray="5 6"/>
<rect x="270" y="52" width="88" height="170" rx="14" fill="#06335c"/>
<rect x="264" y="46" width="88" height="170" rx="14" fill="#10131a"/>
<rect x="271" y="60" width="74" height="140" rx="4" fill="#fff"/>
<rect x="271" y="60" width="74" height="26" rx="4" fill="#0b4f8a"/>
<rect x="279" y="96" width="58" height="6" rx="3" fill="#c9d3e0"/><rect x="279" y="108" width="44" height="6" rx="3" fill="#c9d3e0"/>
<rect x="279" y="126" width="58" height="16" rx="4" fill="#0b4f8a"/><rect x="279" y="150" width="58" height="16" rx="4" fill="none" stroke="#0b4f8a"/>
<rect x="279" y="176" width="40" height="6" rx="3" fill="#c1121f"/>
</svg>`;

function qrSvg(text) {
  const q = qrcode(0, "M"); q.addData(text); q.make();
  const n = q.getModuleCount(), m = 2; let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c+m} ${r+m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n+2*m} ${n+2*m}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#10131a"/></svg>`;
}

function numero(mat) {
  const dig = (mat.match(/\d/g) || []).join("");
  if (!dig) return null;
  // 3 derniers chiffres du matricule (087 -> 87), ramenés entre 1 et 250
  const n = (parseInt(dig.slice(-3), 10) % 250) || 250;
  return { n, n2: String(n % 100).padStart(2, "0") };
}

const liens = () => [esc(E.email), E.linkedin && `<a href="${esc(E.linkedin)}">LinkedIn</a>`, E.portfolio && `<a href="${esc(E.portfolio)}">Portfolio</a>`].filter(Boolean).join(" · ");
const foot = () => `<span>${esc(E.nom)} — ${esc(E.titre)} · ${esc(EC.sigle)}</span><span>${liens()}</span>`;

function accueil() {
  document.title = "Cours et TD — " + EC.sigle;
  $("head").innerHTML = `<div class="top"><div>
    <p class="crumb">${esc(EC.nom)}</p>
    <h1>Espaces des classes — ${esc(EC.sigle)}</h1>
    <p class="lead" style="margin-bottom:10px">${esc(E.nom)}, ${esc(E.titre)}</p>
    <p class="lead">Scannez le QR code de votre classe pour arriver directement dans votre espace : support de cours, sujets de TD, ressources et corrigés.</p>
    <form class="search" id="f"><input id="q" type="search" placeholder="Rechercher une classe, un cours ou un TD" aria-label="Rechercher une classe, un cours ou un TD"></form>
  </div>${illu}</div>`;
  const draw = q => {
    q = q.toLowerCase().trim();
    const list = S.cours.filter(c => !q || [c.niveau,c.code,c.titre,c.resume,...c.tds.map(t=>t.titre)].join(" ").toLowerCase().includes(q));
    let mien = null; try { mien = S.cours.find(c => c.id === localStorage.getItem("classe")); } catch {}
    const retour = mien && !q ? `<a class="fiche retour" href="#${esc(mien.id)}"><div class="cote">Votre classe</div><h3>Retourner à l'espace ${esc(mien.niveau)} — ${esc(mien.code)}</h3></a>` : "";
    $("main").innerHTML = retour + `<h2>Choisissez votre classe</h2>` + (list.length ? `<div class="grid">${list.map(c => `
      <a class="fiche" href="#${esc(c.id)}">
        <div class="classe">${esc(c.niveau)}</div>
        <div class="cote">${esc(c.code)}</div>
        <h3>${esc(c.titre)}</h3>
        <p class="meta">${esc(c.resume)}</p>
        <div class="tags"><span class="tag">${(n => n ? n + " TD" : "TD à venir")(c.tds.filter(t => !t.publie || today() >= t.publie).length)}</span></div>
      </a>`).join("")}</div>` : `<p class="vide">Aucune classe ne correspond à « ${esc(q)} ».</p>`);
  };
  $("f").onsubmit = e => e.preventDefault();
  $("q").oninput = e => draw(e.target.value);
  draw("");
}

function cours(c) {
  document.title = c.niveau + " — " + c.code + " — " + EC.sigle;
  try { localStorage.setItem("classe", c.id); } catch {}
  const url = S.baseUrl + "#" + c.id;
  const tdsVis = (c.tds || []).filter(t => !t.publie || today() >= t.publie);
  $("head").innerHTML = `<p class="crumb"><a href="#">${esc(EC.sigle)}</a> › Espace ${esc(c.niveau)}</p>
    <div class="cote" style="color:#fff;opacity:.85">Espace de la classe · ${esc(c.niveau)}</div>
    <h1>${esc(c.code)} — ${esc(c.titre)}</h1><p class="lead">${esc(c.resume)}</p>
    <div class="tags">${[c.code,c.niveau,c.semestre,c.environnement].filter(Boolean).map(e=>`<span class="tag" style="background:rgb(255 255 255/.12);border-color:rgb(255 255 255/.25)">${esc(e)}</span>`).join("")}</div>`;
  const tds = `<div class="box"><h2>Travaux dirigés et missions de TP</h2>` + (tdsVis.length ? `<div style="display:grid;gap:14px">${tdsVis.map(t => `
    <a class="fiche td-row" href="#${esc(c.id)}-${esc(t.id)}">
      <div><div class="cote">${esc(c.code)}-${esc(t.id.toUpperCase())}</div><h3>${esc(t.titre)}</h3>
      <p class="meta">${[t.duree, t.objectifs.length + " objectifs"].filter(Boolean).map(esc).join(" · ")}${t.errata.length ? ` · <span style="color:var(--car)">${t.errata.length} correction d'énoncé</span>` : ""}</p></div>
      <div class="tampon">Remise<b>${fdate(t.remise)}</b></div>
    </a>`).join("")}</div>` : `<p class="vide" style="margin:0">Les sujets seront publiés ici au fil des séances.</p>`) + `</div>`;
  const plan = (c.chapitres || []).length ? `<div class="box"><h2>Plan du cours</h2>${c.chapitres.map(ch => `
    <details class="chap"><summary>${esc(ch.titre)}</summary><ul class="clean">${ch.sections.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></details>`).join("")}</div>` : "";
  const liste = (t, xs) => xs && xs.length ? `<h3 style="font-size:16px;margin:16px 0 6px">${t}</h3><ul class="clean">${xs.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const support = c.support ? `<div class="box"><h2>Support de cours</h2><p class="meta" style="margin-top:0">Le cours complet au format PDF, à lire en ligne ou à imprimer.</p><a class="btn" href="${esc(c.support)}">Télécharger le support (PDF)</a></div>` : "";
  const fiche = (c.objectif || c.volume || (c.prerequis||[]).length || (c.evaluation||[]).length) ? `<div class="box"><h2>Fiche du cours</h2>
    ${c.objectif ? `<p style="margin:0">${esc(c.objectif)}</p>` : ""}
    ${c.volume ? `<h3 style="font-size:16px;margin:16px 0 6px">Volume horaire</h3><p style="margin:0">${esc(c.volume)}</p>` : ""}
    ${liste("Prérequis", c.prerequis)}${liste("Évaluation", c.evaluation)}</div>` : "";
  const qrBox = `<div class="box"><h2>QR code de la classe</h2><div class="qr">${qrSvg(url)}</div>
    <p class="url">${esc(url)}</p>
    <div class="btns">${c.affiche ? `<a class="btn" href="${esc(c.affiche)}">Affiche à imprimer (PDF)</a>` : ""}<button class="btn alt" id="cu">Copier le lien</button></div>
    <p class="note">Le même QR code figure sur la couverture du support de cours. Le lien peut aussi être partagé dans le groupe de la classe.</p></div>`;
  $("main").innerHTML = `<div class="cols"><div>${tds}${plan}</div><aside>${support}${qrBox}${fiche}</aside></div>`;
  $("cu").onclick = () => copy(url, "Lien de la classe copié");
}

function td(c, t) {
  const url = tdUrl(c, t), code = `${c.code}-${t.id.toUpperCase()}`, ok = today() >= (t.corrige?.date || "9999");
  document.title = code + " — " + t.titre;
  $("head").innerHTML = `<p class="crumb"><a href="#">${esc(EC.sigle)}</a> › <a href="#${esc(c.id)}">Espace ${esc(c.niveau)} (${esc(c.code)})</a> › ${esc(t.id.toUpperCase())}</p>
    <div class="cote" style="color:#fff;opacity:.85">${esc(code)}</div>
    <h1>${esc(t.titre)}</h1>
    <div class="dates"><div>Publié le<strong>${fdate(t.publie)}</strong></div><div>À rendre le<strong>${fdate(t.remise)}</strong></div><div>Durée<strong>${esc(t.duree || "—")}</strong></div></div>`;
  const params = t.parametres ? `<div class="box param"><h2>Mes paramètres personnels</h2>
    <p class="meta" style="margin-top:0">Chaque étudiant a ses propres valeurs. Entrez votre matricule et utilisez exactement celles-ci dans le TD.</p>
    <label for="mat">Matricule</label><input id="mat" inputmode="text" autocomplete="off" placeholder="ex. 2024-087">
    <div id="pv"><p class="note" style="margin-top:12px">Vos valeurs s'afficheront ici.</p></div></div>` : "";
  $("main").innerHTML = `<div class="cols"><div>
    <div class="box"><h2>Objectifs</h2><ul class="clean">${t.objectifs.map(o=>`<li>${esc(o)}</li>`).join("")}</ul>
      <div class="btns" style="margin-top:18px"><a class="btn" href="${esc(t.pdf)}">Télécharger le sujet (PDF)</a></div></div>
    ${params}
    <div class="box"><h2>Corrections de l'énoncé</h2>${t.errata.length ? t.errata.map(e=>`<div class="err">${esc(e.texte)}<br><small>${fdate(e.date)}</small></div>`).join("") : `<p class="vide" style="margin:0">Aucune correction pour l'instant.</p>`}</div>
    <div class="box"><h2>Ressources</h2>${t.ressources.length ? `<ul class="clean">${t.ressources.map(r=>`<li><a href="${esc(r.url)}">${esc(r.label)}</a></li>`).join("")}</ul>` : `<p class="vide" style="margin:0">Pas de ressource complémentaire.</p>`}</div>
    <div class="box"><h2>Corrigé</h2>${!t.corrige ? `<p class="vide" style="margin:0">Pas de corrigé publié pour ce TD.</p>` : ok ? `<a class="btn alt" href="${esc(t.corrige.url)}">Télécharger le corrigé</a>` : `<p class="lock" style="margin:0">Disponible à partir du <strong>${fdate(t.corrige.date)}</strong>, après la remise.</p>`}</div>
  </div><aside>
    <div class="box"><h2>QR code de ce TD</h2><div class="qr" id="qr">${qrSvg(url)}</div>
      <p class="url">${esc(url)}</p>
      <div class="btns"><button class="btn" id="cu">Copier le lien</button><button class="btn alt" id="cs">Copier le QR (SVG)</button></div>
      <p class="note">À placer dans l'en-tête du sujet imprimé.</p></div>
    <div class="box"><h2>Contact</h2><p style="margin:0">${esc(E.nom)}<br>${liens().replaceAll(" · ","<br>")}</p></div>
  </aside></div>`;
  $("cu").onclick = () => copy(url, "Lien copié");
  $("cs").onclick = () => copy(qrSvg(url), "QR code copié en SVG");
  if (t.parametres) {
    const show = () => {
      const k = numero($("mat").value);
      try { localStorage.setItem("matricule", $("mat").value); } catch {}
      $("pv").innerHTML = !k ? `<p class="note" style="margin-top:12px">Le matricule doit contenir des chiffres.</p>` :
        `<table>${t.parametres.map(p=>`<tr><td>${esc(p.label)}</td><td>${esc(p.modele.replaceAll("{n2}",k.n2).replaceAll("{n}",k.n))}</td></tr>`).join("")}</table>`;
    };
    try { $("mat").value = localStorage.getItem("matricule") || ""; } catch {}
    $("mat").oninput = show; if ($("mat").value) show();
  }
}

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const c = S.cours.find(x => h === x.id || h.startsWith(x.id + "-"));
  const t = c && c.tds.find(x => h === c.id + "-" + x.id && (!x.publie || today() >= x.publie));
  if (t) td(c, t); else if (c && h === c.id) cours(c); else accueil();
  $("foot").innerHTML = foot();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
}
