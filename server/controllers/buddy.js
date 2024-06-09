import { pool } from '../db.js'

export const getBuddys = async (req, res) => {
    const { search, filter, sort } = req.query;
    
    // Basis SQL-query om alle buddies op te halen
    let query = 'SELECT * FROM buddys';
    let values = [];
    let conditions = [];

    // Zoekparameter
    if (search) {
        const searchVnaam = search.split("+")[0];
        const searchNaam = search.split("+")[1];
        const searchVnaamReverse = search.split("+")[0]
        const searchNaamReverse = search.split("+")[0]
        conditions.push('(vnaam LIKE ? OR naam LIKE ? OR type LIKE ? OR naam LIKE ? OR vnaam LIKE ?)');
        values.push(`%${searchVnaam}%`, `%${searchNaam}%`,`%${search}`, `%${searchNaamReverse}%`, `%${searchVnaamReverse}%`);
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
    if (sort === '+naam') {
        query += ' ORDER BY vnaam ASC, naam ASC';
    } else if (sort === '-naam') {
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

export const getBuddy = async (req,res) => {
    const id = req.params.id;
    const values = [id]

    const query = 'SELECT * FROM buddys WHERE id = ?'

    try {
        const [result] = await pool.execute(query,values)

        if (result.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Buddy not found',
            });
        }

        const buddy = result[0];

        res.json({
            status: 'success',
            data: buddy,
        });

    } catch(error) {
        console.error("Cannot get buddys", error)
        return res.status(400).json({
            status: "error",
            message: "Bad request"
        })
    }
}

export const addBuddy = async (req, res) => {
    const { vnaam, naam, beschrijving, leeftijd, straat
        ,huisnummer,gemeente,postcode,type,buddy_sinds,afbeelding}
         = req.body;

    const query = 'INSERT INTO buddys (`vnaam`, `naam`, `beschrijving`, `leeftijd`, `straat`, `huisnummer`, `gemeente`, `postcode`, `type`, `buddy_sinds`, `afbeelding`) VALUES (?,?,?,?,?,?,?,?,?,?,?)';
    const values = [ vnaam, naam, beschrijving, leeftijd, straat
        ,huisnummer,gemeente,postcode,type,buddy_sinds,afbeelding]

    try {
        const [result] = await pool.execute(query, values);
        res.status(201).json({
            status: 'success',
            data: {id: result.insertId}
        });
    } catch (error) {
        console.error('Error creating buddy:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Internal Server Error'
        });
    }
};

export const deleteBuddy = async (req, res) => {
    const id = req.params.id

    const query = 'DELETE FROM buddys WHERE id = ?';
    const values = [id]

    try {
        const [result] = await pool.execute(query, values);
        res.status(201).json({
            status: 'success',
            message: 'Buddy succesfully deleted',
        });
    } catch (error) {
        console.error('Error deleting buddy:', error);
        return res.status(500).json({
            status: 'error',
            message: 'Internal Server Error'
        });
    }
};