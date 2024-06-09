export const buddyValidator = (req, res, next) => {
    const { vnaam, naam, beschrijving, leeftijd, straat, huisnummer, gemeente, postcode, type, afbeelding } = req.body;
    const errors = [];

    if (!vnaam || vnaam.trim().length === 0) {
        errors.push('Voornaam is een verplicht veld');
    }

    if (!naam || naam.trim().length === 0) {
        errors.push('Naam is een verplicht veld');
    }

    if (!straat || straat.trim().length === 0) {
        errors.push('Straat is een verplicht veld');
    }

    if (!huisnummer || !huisnummer.trim().match(/^\d{1,3}$/)) {
        errors.push('Huisnummer mag maximaal 3 cijfers bevatten');
    }

    if (!gemeente || gemeente.trim().length === 0) {
        errors.push('Gemeente is een verplicht veld');
    }

    if (!postcode || !postcode.trim().match(/^\d{4}$/)) {
        errors.push('Postcode bestaat uit maximum 4 cijfers');
    }

    if (!(leeftijd > 0 && leeftijd < 100)) {
        errors.push('Leeftijd moet groter zijn dan 0 en kleiner dan 100');
    }

    if (!beschrijving || beschrijving.trim().length === 0) {
        errors.push('Beschrijving is een verplicht veld');
    }

    if (beschrijving.length > 350) {
        errors.push('Beschrijving mag maximaal 350 tekens bevatten');
    }

    if (!type || type.trim().length === 0) {
        errors.push('Kies een type ondersteuning');
    }

    const imageExtensionsPattern = /\.(jpg|jpeg|png|gif|bmp|svg)$/i;
    if (!afbeelding || !imageExtensionsPattern.test(afbeelding.trim())) {
        errors.push('URL van de afbeelding moet een geldige afbeelding zijn');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            status: 'fail',
            message: errors
        });
    }

    next();
};
