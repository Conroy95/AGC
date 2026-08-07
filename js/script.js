const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const resultContainer = document.getElementById('resultContainer');
const output = document.getElementById('output');

fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
            
            // Hier zou de daadwerkelijke analyse plaatsvinden.
            // Voor nu kies ik een willekeurige status om te tonen hoe het werkt:
            toonResultaat('twijfel'); 
        };
        reader.readAsDataURL(file);
    }
});

function toonResultaat(status) {
    resultContainer.style.display = 'block';
    let content = "";

    if (status === 'wel') {
        content = `🟢Wel gebruiken\n[Naam van het product]\n\nUitleg:\nGeen allergenen gevonden in de ingrediëntenlijst.`;
    } else if (status === 'niet') {
        content = `🔴Niet gebruiken\n[Naam van het product]\n\nUitleg:\nDit product bevat een stof uit jouw verboden lijst.`;
    } else {
        content = `🟠Twijfelgeval\n[Naam van het product]\n\nUitleg:\nDe ingrediëntenlijst is onduidelijk of bevat stoffen die nader onderzoek vereisen.`;
    }

    output.innerHTML = `${content}\n\n==== Allergieën Nakijken: ====\nAllergie 1 (Methyldibromoglutonitrile): [Status]\nAllergie 2 (Isothiazolinonen): [Status]\nAllergie 3 (Wolalcoholen / Lanoline): [Status]\n==== Allergieën Gecheckt: ====`;
}
