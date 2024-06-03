import { pool } from '../db.js'

export const getBuddys = async (req, res) => {
    const { search, filter, sort } = req.query;
    
    // Basis SQL-query om alle buddies op te halen
    let query = 'SELECT * FROM buddys';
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