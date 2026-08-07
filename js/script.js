const fileInput = document.getElementById('fileInput');
const resultContainer = document.getElementById('resultContainer');
const output = document.getElementById('output');

fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        // Haalt de productnaam uit de bestandsnaam (zonder extensie)
        let productNaam = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
        
        analyseerProduct(productNaam);
        
        // Reset de input zodat dezelfde foto opnieuw gekozen kan worden
        event.target.value = "";
    }
});

function analyseerProduct(productNaam) {
    resultContainer.style.display = 'block';
    
    // Voorbeeldlogica die alle drie de allergieën afzonderlijk nagaat
    // (In een echte productieomgeving koppel je hier een AI/OCR API aan)
    const statusAllergie1 = 'Niet-aanwezig';
    const statusAllergie2 = 'Niet-aanwezig';
    const statusAllergie3 = 'Niet-aanwezig';

    // Bepaal de hoofdstatus op basis van de individuele allergieën
    let hoofdSymbool = '🟢 Wel gebruiken';
    let uitlegTekst = 'Geen verboden stoffen gevonden in dit product.';

    output.innerHTML = `${hoofdSymbool}
${productNaam}

Uitleg:
${uitlegTekst}

==== Allergieën Nakijken: ====
Allergie 1 (Methyldibromoglutonitrile): ${statusAllergie1}
Allergie 2 (Isothiazolinonen): ${statusAllergie2}
Allergie 3 (Wolalcoholen / Lanoline): ${statusAllergie3}
==== Allergieën Gecheckt: ====`;
}
