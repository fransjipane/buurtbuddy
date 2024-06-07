import { pool } from "../db.js";

export const getAfspraken = async (req, res) => {
  const query = `
  SELECT datum, tijd, buddys.type, buddys.vnaam, buddys.naam, buddys_id FROM afspraken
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
    console.error("Cannot get afspraken", error);
    return res.status(400).json({
      status: "error",
      message: "Bad request",
    });
  }
};

export const addAfspraak = async (req, res) => {
  const {datum, tijd, gebruikers_id, buddys_id}
       = req.body;

  const query = 'INSERT INTO afspraken (`datum`, `tijd`, `gebruikers_id`, `buddys_id`) VALUES (?,?,?,?)';
  const values = [datum, tijd, gebruikers_id, buddys_id]

  try {
      const [result] = await pool.execute(query, values);
      res.status(201).json({
          status: 'success',
          data: {id: result.insertId}
      });
  } catch (error) {
      console.error('Error creating afspraak:', error);
      return res.status(500).json({
          status: 'error',
          message: 'Internal Server Error'
      });
  }
};