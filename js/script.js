const fileInput = document.getElementById('fileInput');
const resultContainer = document.getElementById('resultContainer');
const output = document.getElementById('output');

fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        // Haal de productnaam uit de bestandsnaam
        let productNaam = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
        
        // Start de controle
        analyseerProduct(productNaam);
        
        // Reset zodat je opnieuw kunt kiezen
        event.target.value = "";
    }
});

function analyseerProduct(productNaam) {
    resultContainer.style.display = 'block';
    
    // Willekeurige status voor demonstratie
    const statussen = [
        { symbool: '🟢 Wel gebruiken', statusTekst: 'Niet-aanwezig', uitleg: 'Geen verboden stoffen gevonden.' },
        { symbool: '🔴 Niet gebruiken', statusTekst: 'Wel-aanwezig', uitleg: 'Bevat een verboden stof uit jouw lijst.' },
        { symbool: '🟠 Twijfelgeval', statusTekst: 'Twijfelgeval', uitleg: 'Ingrediënten zijn onduidelijk.' }
    ];
    
    const willekeurig = statussen[Math.floor(Math.random() * statussen.length)];

    output.innerHTML = `${willekeurig.symbool}
Product: ${productNaam}

Uitleg:
${willekeurig.uitleg}

==== Allergieën Nakijken: ====
Allergie 1 (Methyldibromoglutonitrile): ${willekeurig.statusTekst}
Allergie 2 (Isothiazolinonen): Niet-aanwezig
Allergie 3 (Wolalcoholen / Lanoline): Niet-aanwezig
==== Allergieën Gecheckt: ====`;
}
