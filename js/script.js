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
            
            // Simuleer een nieuwe controle elke keer
            analyseerProduct();
        };
        reader.readAsDataURL(file);
        
        // Zorg dat de input wordt gereset zodat je dezelfde foto opnieuw kunt kiezen
        event.target.value = ""; 
    }
});

function analyseerProduct() {
    resultContainer.style.display = 'block';
    
    // Willekeurige status voor demonstratie - vervang dit later door jouw AI logica
    const statussen = ['wel', 'niet', 'twijfel'];
    const gekozenStatus = statussen[Math.floor(Math.random() * statussen.length)];
    
    let content = "";
    if (gekozenStatus === 'wel') {
        content = `🟢Wel gebruiken\n[Product Naam]\n\nUitleg:\nGeen allergenen gevonden.`;
    } else if (gekozenStatus === 'niet') {
        content = `🔴Niet gebruiken\n[Product Naam]\n\nUitleg:\nBevat een verboden stof.`;
    } else {
        content = `🟠Twijfelgeval\n[Product Naam]\n\nUitleg:\nIngrediëntenlijst onduidelijk.`;
    }

    output.innerHTML = `${content}\n\n==== Allergieën Nakijken: ====\nAllergie 1 (Methyldibromoglutonitrile): ${gekozenStatus === 'niet' ? 'Wel-aanwezig' : 'Niet-aanwezig'}\nAllergie 2 (Isothiazolinonen): Niet-aanwezig\nAllergie 3 (Wolalcoholen / Lanoline): Niet-aanwezig\n==== Allergieën Gecheckt: ====`;
}
