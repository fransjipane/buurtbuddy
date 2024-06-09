export const berichtValidator = (req, res, next) => {
    const { vnaam, naam, bericht } = req.body;
    const errors = [];

    if (!vnaam || vnaam.trim().length === 0) {
        errors.push('Voornaam is een verplicht veld');
    }

    if (!naam || naam.trim().length === 0) {
        errors.push('Naam is een verplicht veld');
    }

    if (!bericht || bericht.trim().length === 0) {
        errors.push('Bericht is een verplicht veld');
    }

    if (bericht.length > 350) {
        errors.push('Bericht mag maximaal 350 tekens bevatten');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            status: 'fail',
            message: errors
        });
    }

    next();
};
