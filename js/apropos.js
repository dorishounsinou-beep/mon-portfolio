// Fonction pour afficher les détails académiques
function showDetails(year) {
    const details = {
        2024: "École XYZ, Paris, France. Programme : Baccalauréat Scientifique.",
        2025: "Université ABC, Lyon, France. Programme : Licence en Informatique.",
        2027: "Université DEF, Londres, Royaume-Uni. Programme : Master en Développement Web."
    };

    document.getElementById('education-details').innerText = details[year];
}

// Fonction pour afficher une activité avec une image
function showActivity(activityNumber) {
    const activities = {
        1: { description: "Activité sportive - Football", image: "image1.jpg" },
        2: { description: "Activité culturelle - Théâtre", image: "image2.jpg" },
        3: { description: "Activité humanitaire - Bénévolat", image: "image3.jpg" }
    };

    const content = document.getElementById('activity-content');
    content.innerHTML = `
        <p>${activities[activityNumber].description}</p>
        <img src="${activities[activityNumber].image}" alt="Activité ${activityNumber}" style="width: 100%; border-radius: 5px;">
    `;
}


//

function changeContent(an, element){
    if(an==='2007') {
document.getElementById('titre').innerText = "École Primaire:EPP LOM-NAVA";
document.getElementById('soustitre').innerText = "Ville : Cotonou, Bénin";
document.getElementById('paragraphe').innerText = "Tout le primaire a été un succès seulement dans ce école. Et c'est aussi dans ce école j'ai eu nmon premier diplome d'entré au Collège.";
document.getElementById('picture').src = "images/téléchargement.jpeg";
    } else if ( an==='2014') {
document.getElementById('titre').innerText = "CEG SURU-LERE";
document.getElementById('soustitre').innerText = "Ville : Cotonou, Bénin";
document.getElementById('paragraphe').innerText = "Cela correspond à l'année où j'ai eu le Certificat d'études primaires toujours dans cette même école. C'était vraiment une joie pour moi .";
document.getElementById('picture').src = "images/images.jpeg";
    } else if ( an==='2018') {
        document.getElementById('titre').innerText = "Collège Privé: NOTRE DAME DE TOUTE GRACE";
        document.getElementById('soustitre').innerText = "Ville : Cotonou, Bénin";
        document.getElementById('paragraphe').innerText = "Cela correspond à l'année où j'ai eu le Brevet d'études Premier Cycle. Je venais de parcourir 3 ans au collège , 3ans de joie, de difficulté et d'adaptation. C'était vraiment une joie pour moi .";
        document.getElementById('picture').src = "images/téléchargement (1).jpeg";
    } else if ( an==='2023') {
        document.getElementById('titre').innerText = "Collège Privé: Saint-Laurent";
        document.getElementById('soustitre').innerText = "Ville : Cotonou, Bénin";
        document.getElementById('paragraphe').innerText = "Cela correspond à l'année où j'ai eu le Baccalauréat. Je venais de parcourir 7 ans au collège , de joie, d'apprentissage. Je venais d'obtenir mon tout premier diplôme universitaire et j'étais très fier de moi.";
        document.getElementById('picture').src = "images/cropped-Logo-saint-Laurent-blanc.jpg";
    } else if ( an==='2024') {
        document.getElementById('titre').innerText = "Université: ESGIS";
        document.getElementById('soustitre').innerText = "Ville : Cotonou, Bénin";
        document.getElementById('paragraphe').innerText ="Je suis la pour préparer mon avenir par le travail en informatique jusqu'a la Finalisation du Master avec un mémoire sur l'intelligence artificielle appliquée.";
        document.getElementById('picture').src = "images/ecole4.jpg";
    }
    const activeLines = document.querySelectorAll('.ligne.active, .point.active, .an.active');
    activeLines.forEach(activeElement=>activeElement.classList.remove('active'));
    const parent = element.parentElement;
     element.classList.add('active');
    parent.querySelector('.point').classList.add('active');
    parent.previousElementSibling.classList.add('active');
}

const divs = document.querySelectorAll('.yi4');
const picture2 = document.getElementById('picture2');
divs.forEach(div => {
    div.addEventListener('click',() => {
        const newImgSrc = div.getAttribute('data-img');
        picture2.src = newImgSrc ;
        divs.forEach(d =>d.classList.remove('active'));
        div.classList.add('active');
    });
}

);
function changeLieu(lieu, element){
    if(lieu==='Paris') {
document.getElementById('lieu').innerText = "la tour eiffel";
document.getElementById('date').innerText = " 1er Janvier 2023";
document.getElementById('paragraph').innerText = "J'ai eu à visiter Paris pour y passer le nouvel an . La tour eiffel le lieu incontournable était un endroit incroyable.C'est une ville charante, pleine de vie et très accueillante." ;
document.getElementById('pictur').src = "images/par.jpg";
    } else if ( lieu==='New-York') {
document.getElementById('lieu').innerText = "Times square";
document.getElementById('date').innerText = "2 août 2018";
document.getElementById('paragraph').innerText = "Times square : le lieu rempli de panneau. J'étais tellement excité de visiter ce lieu. Une belle exopérience visuelle.";
document.getElementById('pictur').src = "images/ts.jpg";
    } else if ( lieu==='Chine') {
        document.getElementById('lieu').innerText = "La muraille de chine";
        document.getElementById('date').innerText = "3 septempre 2021";
        document.getElementById('paragraph').innerText = "Suite à mon voyage effectué en chine j'ai eu la possibilité de traverser la muraille de chine.Une tres belle excursion et un challenge relevé.";
        document.getElementById('pictur').src = "images/mu.jpg";
    } else if ( lieu==='sao tome') {
        document.getElementById('lieu').innerText = "La bouche de l'enfer";
        document.getElementById('date').innerText = "12 mars 2020";
        document.getElementById('paragraph').innerText = "J'ai eu la chance de visiter la bouche de l'enfer et de voir à quoi elle ressemblait.Une magnifique expérience visuelle pour moi.";
        document.getElementById('pictur').src = "images/be.jpg";
    } else if ( lieu==='bruxelles') {
        document.getElementById('lieu').innerText = "Le palais royal";
        document.getElementById('date').innerText = "5 juillet 2024";
        document.getElementById('paragraph').innerText ="le palais royal de bruxelles: un magnifique lieu rempli d'histoire que j'ai eu à visiter au cours d'un voyage en belgique";
        document.getElementById('pictur').src = "images/pal.jpg";
    }
    const activeLines = document.querySelectorAll('.ligne.active, .point.active, .an.active');
    activeLines.forEach(activeElement=>activeElement.classList.remove('active'));
    const parent = element.parentElement;
     element.classList.add('active');
    parent.querySelector('.point').classList.add('active');
    parent.previousElementSibling.classList.add('active');
}
function showDetails(id) {
    // Hide all details
    const details = document.querySelectorAll('.details');
    details.forEach(detail => detail.style.display = 'none');

    // Remove active class from all dates
    const dates = document.querySelectorAll('.date');
    dates.forEach(date => date.classList.remove('active'));

    // Show selected detail and add active class
    document.getElementById(id).style.display = 'block';
    event.target.classList.add('active');
}





