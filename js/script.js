const captureBtn = document.getElementById('captureBtn');
const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const previewContainer = document.getElementById('previewContainer');
const checkBtn = document.getElementById('checkBtn');
const resultContainer = document.getElementById('resultContainer');
const output = document.getElementById('output');

captureBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            previewContainer.style.display = 'block';
            resultContainer.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});

checkBtn.addEventListener('click', () => {
    // Voorbeeld output format op basis van jouw regels:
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
    resultContainer.style.display = 'block';
});
