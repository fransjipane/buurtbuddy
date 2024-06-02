import { pool } from '../db.js'

export const getBuddys = async (req, res) => {
    const { search, filter, sort } = req.query;
    
    // Basis SQL-query om alle buddies op te halen
    let query = 'SELECT vnaam, naam, beschrijving, leeftijd, straat, huisnummer, gemeente, postcode, type, buddy_sinds, afbeelding FROM buddys';
    let values = [];
    let conditions = [];

    // Zoekparameter
    if (search) {
        conditions.push('(vnaam LIKE ? OR naam LIKE ?)');
        values.push(`%${search}%`, `%${search}%`);
    }

    // Type filter
    if (filter) {
        const typeValues = filter.split(',');
        const typeConditions = typeValues.map(() => 'type = ?').join(' OR ');
        conditions.push(`(${typeConditions})`);
        values.push(...typeValues);
    }

    // Voeg WHERE clausule toe als er voorwaarden zijn
    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }

    // Sorteeroptie
    if (sort === 'name_asc') {
        query += ' ORDER BY vnaam ASC, naam ASC';
    } else if (sort === 'name_desc') {
        query += ' ORDER BY vnaam DESC, naam DESC';
    }
    try {
        const [result] = await pool.execute(query,values)
        res.status(200).json({
            status: "succes",
            data: {
                result
            }
        })
    } catch(error) {
        console.error("Cannot get buddies", error)
        return res.status(400).json({
            status: "error",
            message: "Bad request"
        })
    }
}

/* export const addBuddy = async (req, res) => {
    const { sex, location, age, img_url, name } = req.body;

    const query = 'INSERT INTO cats (`sex`, `location`, `age`, `img_url`, `name`) VALUES (?,?,?,?,?)';
    const values = [sex, location, age, img_url, name];

    try {
        const [result] = await pool.execute(query, values);
        res.status(201).json({
            status: 'success',
            data: {id: result.insertId}
        });
    } catch (error) {
        console.error('Error creating user:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Internal Server Error'
        });
    }
}; */