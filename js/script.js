const forbiddenAlg1 = [
    "methyldibromoglutonitrile", "mdgn", "mdbgn", "dibromodicyanobutane", 
    "2-bromo-2-(bromomethyl)-glutaronitrile", "1,2-dibroom-2,4-dicyanobutaan", 
    "1,2-dibromo-2,4dicyanobutane", "2-bromo-2-(bromomethyl)-pentanedinitrile", 
    "1-bromo-1-(bromomethyl)-1,3-propanedicarbonitrile", "euxyl k-400", 
    "tektamer 38", "metacide 38", "merguard 1105"
];

const forbiddenAlg2 = [
    "isothiazolinonen", "methyl(chloro)-isothiazolinone", "methylchloroisothiazolinone", 
    "methylisothiazolinone", "benz-isothiazolinone", "benzisothiazolinone", 
    "octyl-isothiazolinone", "octylisothiazolinone", "dichlorooctyl-isothiazolinone"
];

const forbiddenAlg3 = [
    "wolalcoholen", "wolvet", "lanoline", "lanolin", "lanolin alcohol", 
    "adeps lanae", "amerchol l101", "stearylalcohol", "cetylalcohol", 
    "cetostearylalcohol", "oleylalcohol", "e 913"
];

document.getElementById('checkButton').addEventListener('click', async () => {
    const fileInput = document.getElementById('imageInput');
    if (fileInput.files.length === 0) {
        alert("Selecteer of upload eerst een foto van het etiket.");
        return;
    }

    const file = fileInput.files[0];
    
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('result').classList.add('hidden');

    try {
        const { data: { text } } = await Tesseract.recognize(file, 'nld+eng');
        const lowerText = text.toLowerCase();

        const hasAlg1 = forbiddenAlg1.some(item => lowerText.includes(item));
        const hasAlg2 = forbiddenAlg2.some(item => lowerText.includes(item));
        const hasAlg3 = forbiddenAlg3.some(item => lowerText.includes(item));

        let status = "🟢Wel gebruiken";
        let explanation = "Geen bekende allergenen gevonden in de ingrediëntenlijst.";
        
        let a1Res = "Niet-aanwezig";
        let a2Res = "Niet-aanwezig";
        let a3Res = "Niet-aanwezig";

        if (hasAlg1 || hasAlg2 || hasAlg3) {
            status = "🔴Niet gebruiken";
            let foundList = [];
            if (hasAlg1) { foundList.push("Methyldibromoglutonitrile"); a1Res = "Wel-aanwezig"; }
            if (hasAlg2) { foundList.push("Isothiazolinonen"); a2Res = "Wel-aanwezig"; }
            if (hasAlg3) { foundList.push("Wolalcoholen / Lanoline"); a3Res = "Wel-aanwezig"; }
            explanation = "Bevat stoffen die vermeden moeten worden: " + foundList.join(", ") + ".";
        }

        const outputFormatted = `${status}
Ingevoerd product

Uitleg:
${explanation}

==== Allergieën Nakijken: ====
Allergie 1 (Methyldibromoglutonitrile): ${a1Res}.

Allergie 2 (Isothiazolinonen): ${a2Res}.

Allergie 3 (Wolalcoholen / Lanoline): ${a3Res}.
==== Allergieën Gecheckt: ====`;

        document.getElementById('outputText').innerText = outputFormatted;
        document.getElementById('rawText').innerText = text;

        document.getElementById('loading').classList.add('hidden');
        document.getElementById('result').classList.remove('hidden');

    } catch(error) {
        console.error(error);
        alert("Er is iets misgegaan bij het uitlezen van de foto.");
        document.getElementById('loading').classList.add('hidden');
    }
});
