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
            
            // Hier zou de logica komen om de foto te analyseren
            toonResultaatVoorbeeld();
        };
        reader.readAsDataURL(file);
    }
});

function toonResultaatVoorbeeld() {
    resultContainer.style.display = 'block';
    output.innerHTML = `
🔴Niet gebruiken
[Voorbeeld Product]

Uitleg:
[Dit product bevat een verboden stof uit de lijst.]

==== Allergieën Nakijken: ====
Allergie 1 (Methyldibromoglutonitrile): Wel-aanwezig.
Allergie 2 (Isothiazolinonen): Niet-aanwezig.
Allergie 3 (Wolalcoholen / Lanoline): Niet-aanwezig.
==== Allergieën Gecheckt: ====
    `;
}
