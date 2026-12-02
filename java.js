function verifierEmail(email) {
    var adr = email.trim();

    if (adr === "" || adr.indexOf(" ") !== -1) {
        return false;
    }

    var posArobase = adr.indexOf("@");
    var dernierArobase = adr.lastIndexOf("@");
    var posPoint = adr.lastIndexOf(".");

    if (posArobase <= 0 || posArobase !== dernierArobase) {
        return false;
    }

    if (posPoint <= posArobase + 1) {
        return false;
    }

    var ext = adr.substring(posPoint + 1);
    if (ext.length < 2) {
        return false;
    }

    return true;
}

function verifierFormulaire() {
    var nom = document.getElementById("nom").value.trim();
    var champEmail = document.getElementById("email");
    var email = champEmail.value.trim();
    var specialite = document.getElementById("specialite").value;
    var motivation = document.getElementById("motivation").value.trim();
    var zoneMsg = document.getElementById("message-resultat");

    zoneMsg.style.marginTop = "12px";
    zoneMsg.style.fontWeight = "bold";

    if (nom.length < 3) {
        zoneMsg.textContent = "❌ Veuillez entrer un nom complet (au moins 3 caractères).";
        zoneMsg.style.color = "#ff6b6b";
        document.getElementById("nom").focus();
        return false;
    }

    if (!verifierEmail(email)) {
        zoneMsg.textContent = "❌ Email invalide ! Exemple : nom@iset.tn";
        zoneMsg.style.color = "#ff6b6b";
        champEmail.focus();
        return false;
    }

    if (specialite === "") {
        zoneMsg.textContent = "❌ Veuillez choisir une spécialité.";
        zoneMsg.style.color = "#ff6b6b";
        document.getElementById("specialite").focus();
        return false;
    }

    if (motivation.length < 10) {
        zoneMsg.textContent = "❌ La motivation doit contenir au moins 10 caractères.";
        zoneMsg.style.color = "#ff6b6b";
        document.getElementById("motivation").focus();
        return false;
    }

    zoneMsg.textContent = "✅ Formulaire valide pour " + nom + " (" + specialite + ").";
    zoneMsg.style.color = "#4ce0a5";
    return false;
}

function filtrerProjetsIndex(domaineChoisi) {
    var p1 = document.getElementById("mini-projet-1");
    var p2 = document.getElementById("mini-projet-2");
    var p3 = document.getElementById("mini-projet-3");

    if (!p1 || !p2 || !p3) {
        return;
    }

    var d1 = document.getElementById("domaine-projet-1").textContent.trim();
    var d2 = document.getElementById("domaine-projet-2").textContent.trim();
    var d3 = document.getElementById("domaine-projet-3").textContent.trim();

    var nbAffichés = 0;

    if (domaineChoisi === "Tous" || d1 === domaineChoisi) {
        p1.style.display = "flex";
        nbAffichés++;
    } else {
        p1.style.display = "none";
    }

    if (domaineChoisi === "Tous" || d2 === domaineChoisi) {
        p2.style.display = "flex";
        nbAffichés++;
    } else {
        p2.style.display = "none";
    }

    if (domaineChoisi === "Tous" || d3 === domaineChoisi) {
        p3.style.display = "flex";
        nbAffichés++;
    } else {
        p3.style.display = "none";
    }

    var compteur = document.getElementById("compteur-projets-index");
    if (compteur) {
        if (nbAffichés <= 1) {
            compteur.textContent = nbAffichés + " projet";
        } else {
            compteur.textContent = nbAffichés + " projets";
        }
    }
}













function verifierContact() {
    var nom = document.getElementById("nom_contact").value.trim();
    var champEmail = document.getElementById("email_contact");
    var email = champEmail.value.trim();
    var sujet = document.getElementById("sujet").value.trim();
    var message = document.getElementById("message").value.trim();
    var zoneMsg = document.getElementById("message-contact");

    zoneMsg.style.marginTop = "12px";
    zoneMsg.style.fontWeight = "bold";

    if (nom.length < 3) {
        zoneMsg.textContent = "❌ Veuillez entrer votre nom complet (au moins 3 caractères).";
        zoneMsg.style.color = "#ff6b6b";
        document.getElementById("nom_contact").focus();
        return false;
    }

    if (!verifierEmail(email)) {
        zoneMsg.textContent = "❌ Email invalide ! Exemple : nom@iset.tn";
        zoneMsg.style.color = "#ff6b6b";
        champEmail.focus();
        return false;
    }

    if (sujet.length < 3) {
        zoneMsg.textContent = "❌ Veuillez saisir un sujet (au moins 3 caractères).";
        zoneMsg.style.color = "#ff6b6b";
        document.getElementById("sujet").focus();
        return false;
    }

    if (message.length < 10) {
        zoneMsg.textContent = "❌ Le message doit contenir au moins 10 caractères.";
        zoneMsg.style.color = "#ff6b6b";
        document.getElementById("message").focus();
        return false;
    }

    zoneMsg.textContent = "✅ Message prêt à être envoyé par " + nom + ".";
    zoneMsg.style.color = "#4ce0a5";
    return false; 
}