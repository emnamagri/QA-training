
const tabs = document.querySelectorAll(".tab");
const labs = document.querySelectorAll(".lab");

// Navigation entre les ateliers
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    labs.forEach(lab => lab.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.target).classList.add("active");
  });
});

// ATELIER TDD
const tddTest = document.getElementById("tddTest");
const tddOutput = document.getElementById("tddOutput");
const tddAction = document.getElementById("tddAction");
const tddFeedback = document.getElementById("tddFeedback");

let tddPhase = "red";

document.getElementById("runTdd").addEventListener("click", () => {
  if (!tddTest.value) {
    tddOutput.textContent = "Sélectionnez d'abord un test.";
    return;
  }

  const messages = {
    valid: "FAILED\nLa classe Account n'existe pas encore.\nRésultat attendu : transfert accepté.",
    insufficient: "FAILED\nLa règle de vérification du solde n'est pas encore implémentée.",
    negative: "FAILED\nLa validation du montant n'est pas encore implémentée."
  };

  tddOutput.textContent = messages[tddTest.value];
  tddPhase = "red";
  tddFeedback.textContent = "RED : le test échoue. Vous devez maintenant écrire le code.";
  tddFeedback.className = "feedback error";
});

document.getElementById("tddNext").addEventListener("click", () => {
  if (!tddAction.value) {
    tddFeedback.textContent = "Choisissez une action.";
    tddFeedback.className = "feedback error";
    return;
  }

  if (tddPhase === "red" && tddAction.value === "write") {
    tddOutput.textContent = "PASSED\n1 test exécuté\n1 test réussi";
    tddPhase = "green";
    tddFeedback.textContent = "GREEN : le code minimal permet de faire passer le test.";
    tddFeedback.className = "feedback success";
  } else if (tddPhase === "green" && tddAction.value === "refactor") {
    tddOutput.textContent = "PASSED\nTests exécutés après refactorisation\nTous les tests réussissent.";
    tddFeedback.textContent = "REFACTOR : le code est amélioré sans modifier son comportement.";
    tddFeedback.className = "feedback success";
  } else {
    tddFeedback.textContent = "Cette action ne correspond pas à l'étape actuelle du cycle. Relisez le résultat du terminal.";
    tddFeedback.className = "feedback error";
  }
});

// ATELIER ATDD
document.getElementById("prepareAtdd").addEventListener("click", () => {
  const selected = [...document.querySelectorAll('#atdd input[type="checkbox"]:checked')];
  const result = document.getElementById("atddResult");
  const required = ["AT01", "AT02", "AT03", "AT04"];
  const selectedIds = selected.map(item => item.value);

  result.hidden = false;

  if (required.every(id => selectedIds.includes(id))) {
    result.innerHTML = `
      <h3>Fiche de tests préparée</h3>
      <p>4 cas de test sélectionnés.</p>
      <p>Vous avez couvert les règles métier principales.</p>
      <strong>Étape suivante : transmettre les tests au développeur.</strong>
    `;
  } else {
    result.innerHTML = `
      <h3>Couverture incomplète</h3>
      <p>Vous avez sélectionné ${selected.length} cas sur 4.</p>
      <p>Réexaminez les règles métier avec l'équipe.</p>
    `;
  }
});

// ATELIER BDD
document.getElementById("generateBdd").addEventListener("click", () => {
  const given = document.getElementById("bddGiven").value;
  const when = document.getElementById("bddWhen").value;
  const then = document.getElementById("bddThen").value;

  if (!given || !when || !then) {
    document.getElementById("bddScenario").textContent =
      "Complétez les trois parties du scénario.";
    return;
  }

  const scenario = `Feature: Transfert bancaire

  Scenario: Transfert entre deux comptes
    Given ${given.toLowerCase()}
    When ${when.toLowerCase()}
    Then ${then.toLowerCase()}`;

  document.getElementById("bddScenario").textContent = scenario;
});

document.getElementById("runBdd").addEventListener("click", () => {
  const given = document.getElementById("bddGiven").value;
  const when = document.getElementById("bddWhen").value;
  const then = document.getElementById("bddThen").value;
  const feedback = document.getElementById("bddFeedback");

  if (!given || !when || !then) {
    feedback.textContent = "Générez d'abord un scénario complet.";
    feedback.className = "feedback error";
    return;
  }

  const success =
    (given.includes("500 DT") &&
      when.includes("200 DT") &&
      then.includes("300 DT")) ||
    (given.includes("100 DT") &&
      when.includes("-50 DT") &&
      then.includes("refusé"));

  if (success) {
    feedback.textContent = "PASS — Le résultat correspond au scénario attendu.";
    feedback.className = "feedback success";
  } else {
    feedback.textContent = "FAIL — Le résultat ne correspond pas aux règles métier de ce scénario. Vérifiez vos données et votre résultat attendu.";
    feedback.className = "feedback error";
  }
});
