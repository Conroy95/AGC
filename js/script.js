const cameraInput = document.getElementById('cameraInput');
const uploadInput = document.getElementById('uploadInput');
const imagePreview = document.getElementById('imagePreview');
const previewContainer = document.getElementById('previewContainer');
const resultContainer = document.getElementById('resultContainer');
const output = document.getElementById('output');

// Functie om de invoer te verwerken
function verwerkBestand(event) {
    const file = event.target.files[0];
    if (file) {
        // Haal de productnaam uit de bestandsnaam (zonder extensie)
        let productNaam = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

        const reader = new FileReader();
        reader.onload = function(e) {
            imagePreview.src = e.target.result;
            previewContainer.style.display = 'block';
            
            // Start de controle met de echte bestandsnaam als productnaam
            analyseerProduct(productNaam);
        };
        reader.readAsDataURL(file);
        
        // Reset de input zodat dezelfde foto nogmaals gekozen kan worden
        event.target.value = "";
    }
}

cameraInput.addEventListener('change', verwerkBestand);
uploadInput.addEventListener('change', verwerkBestand);

function analyseerProduct(productNaam) {
    resultContainer.style.display = 'block';
    
    // Willekeurige status om te testen (Wel, Niet, Twijfel)
    const statussen = [
        { symbool: '🟢 Wel gebruiken', statusTekst: 'Niet-aanwezig', uitleg: 'Geen verboden stoffen gevonden.' },
        { symbool: '🔴 Niet gebruiken', statusTekst: 'Wel-aanwezig', uitleg: 'Bevat een verboden stof uit jouw lijst.' },
        { symbool: '🟠 Twijfelgeval', statusTekst: 'Twijfelgeval', uitleg: 'Ingrediënten zijn onduidelijk.' }
    ];
    
    const willekeurig = statussen[Math.floor(Math.random() * statussen.length)];

    output.innerHTML = `${willekeurig.symbool}
${productNaam}

Uitleg:
${willekeurig.uitleg}

==== Allergieën Nakijken: ====
Allergie 1 (Methyldibromoglutonitrile): ${willekeurig.statusTekst}
Allergie 2 (Isothiazolinonen): Niet-aanwezig
Allergie 3 (Wolalcoholen / Lanoline): Niet-aanwezig
==== Allergieën Gecheckt: ====`;
}
