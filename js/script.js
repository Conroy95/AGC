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
    
    // Mogelijke scenario's ter demonstratie (zodat je ziet dat ze verspringen)
    const scenarioef = [
        {
            klasse: 'result-wel',
            symbool: '🟢 Wel gebruiken',
            uitleg: 'Dit product is volledig veilig en bevat geen van jouw allergieën.',
            a1: 'Niet-aanwezig',
            a2: 'Niet-aanwezig',
            a3: 'Niet-aanwezig'
        },
        {
            klasse: 'result-niet',
            symbool: '🔴 Niet gebruiken',
            uitleg: 'PAS OP! Dit product bevat stoffen waar je allergisch voor bent.',
            a1: 'Wel-aanwezig',
            a2: 'Niet-aanwezig',
            a3: 'Niet-aanwezig'
        },
        {
            klasse: 'result-twijfel',
            symbool: '🟠 Twijfelgeval',
            uitleg: 'De ingrediëntenlijst is onduidelijk, voorzichtigheid is geboden.',
            a1: 'Twijfelgeval',
            a2: 'Niet-aanwezig',
            a3: 'Niet-aanwezig'
        }
    ];
    
    // Kies willekeurig een scenario om te testen
    const gekozen = scenarioef[Math.floor(Math.random() * scenarioef.length)];

    // Pas de kleur-class van de box direct aan
    resultContainer.className = 'result-box ' + gekozen.klasse;

    output.innerHTML = `${gekozen.symbool}

Uitleg:
${gekozen.uitleg}

==== Allergieën Nakijken: ====

Allergie 1 (Methyldibromoglutonitrile): ${gekozen.a1}
Allergie 2 (Isothiazolinonen): ${gekozen.a2}
Allergie 3 (Wolalcoholen / Lanoline): ${gekozen.a3}

==== Allergieën Gecheckt: ====`;
}
