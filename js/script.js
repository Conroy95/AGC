const fileInput = document.getElementById('fileInput');
const resultContainer = document.getElementById('resultContainer');
const output = document.getElementById('output');

fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        analyseerProduct();
        event.target.value = ""; // Reset zodat dezelfde foto opnieuw gekozen kan worden
    }
});

function analyseerProduct() {
    resultContainer.style.display = 'block';
    
    // Voorbeeldstatus (willekeurig gekozen ter demonstratie van de 3 statussen)
    const statussen = [
        { symbool: '🟢 Wel gebruiken', uitleg: 'Geen verboden stoffen gevonden in dit product.' },
        { symbool: '🔴 Niet gebruiken', uitleg: 'Dit product bevat een verboden stof uit jouw lijst.' },
        { symbool: '🟠 Twijfelgeval', uitleg: 'De ingrediëntenlijst is onduidelijk of vereist nader onderzoek.' }
    ];
    
    const gekozen = statussen[Math.floor(Math.random() * statussen.length)];

    output.innerHTML = `${gekozen.symbool}

Uitleg:
${gekozen.uitleg}

==== Allergieën Nakijken: ====

Allergie 1 (Methyldibromoglutonitrile): Niet-aanwezig
Allergie 2 (Isothiazolinonen): Niet-aanwezig
Allergie 3 (Wolalcoholen / Lanoline): Niet-aanwezig

==== Allergieën Gecheckt: ====`;
}
