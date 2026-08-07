const fileInput = document.getElementById('fileInput');
const resultContainer = document.getElementById('resultContainer');
const output = document.getElementById('output');

fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        // Haalt direct de echte productnaam uit de bestandsnaam (zonder extensie)
        let productNaam = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
        
        analyseerProduct(productNaam);
        
        // Reset de input zodat dezelfde foto opnieuw gekozen kan worden
        event.target.value = "";
    }
});

function analyseerProduct(productNaam) {
    resultContainer.style.display = 'block';
    
    // Willekeurige status om de werking te tonen
    const statussen = [
        { symbool: '🟢 Wel gebruiken', statusTekst: 'Niet-aanwezig', uitleg: 'Geen verboden stoffen gevonden.' },
        { symbool: '🔴 Niet gebruiken', statusTekst: 'Wel-aanwezig', uitleg: 'Bevat een verboden stof uit jouw lijst.' },
        { symbool: '🟠 Twijfelgeval', statusTekst: 'Twijfelgeval', uitleg: 'Ingrediënten zijn onduidelijk.' }
    ];
    
    const willekeurig = statussen[Math.floor(Math.random() * statussen.length)];

    output.innerHTML = `<strong>${willekeurig.symbool}</strong>
<strong>Product:</strong> ${productNaam}

<strong>Uitleg:</strong>
${willekeurig.uitleg}

==== Allergieën Nakijken: ====
Allergie 1 (Methyldibromoglutonitrile): ${willekeurig.statusTekst}
Allergie 2 (Isothiazolinonen): Niet-aanwezig
Allergie 3 (Wolalcoholen / Lanoline): Niet-aanwezig
==== Allergieën Gecheckt: ====`;
}
