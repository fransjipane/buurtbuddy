import { pool } from "../db.js";

export const getAfspraken = async (req, res) => {
  const query = `
  SELECT datum, tijd, buddys.type, buddys.vnaam, buddys.naam FROM afspraken
  INNER JOIN buddys ON buddys.id = buddys_id
  INNER JOIN gebruikers ON gebruikers.id = gebruikers_id;
  `;

  const values = ["datum", "tijd", "type", "vnaam", "naam"];
  try {
    const [result] = await pool.execute(query, values);
    res.status(200).json({
      status: "succes",
      data: {
        result,
      },
    });
  } catch (error) {
    console.error("Cannot get berichten", error);
    return res.status(400).json({
      status: "error",
      message: "Bad request",
    });
  }
};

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
