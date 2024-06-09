export const afspraakValidator = (req, res, next) => {
    const { datum, tijd } = req.body;
    const errors = [];

    if (!datum || datum.trim().length === 0) {
        errors.push('Datum is een verplicht veld');
    }

    if (!tijd || tijd.trim().length === 0) {
        errors.push('Tijd is een verplicht veld');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            status: 'fail',
            message: errors
        });
    }

    next();
};
