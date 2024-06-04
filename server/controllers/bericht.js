import { pool } from "../db.js";

export const getBerichten = async (req, res) => {
  const query =
    "SELECT bericht, datum_gepost, tijd_gepost, vnaam,naam FROM berichten INNER JOIN gebruikers ON gebruikers_id = gebruikers.id";
  const values = ["bericht", "datum_gepost", "tijd_gepost", "vnaam", "naam"];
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

export const addBericht = async (req, res) => {
  const {bericht, datum_gepost, tijd_gepost, gebruikers_id}
       = req.body;

  const query = 'INSERT INTO berichten (`bericht`, `datum_gepost`, `tijd_gepost`, `gebruikers_id`) VALUES (?,?,?,?)';
  const values = [bericht, datum_gepost, tijd_gepost, gebruikers_id]

  try {
      const [result] = await pool.execute(query, values);
      res.status(201).json({
          status: 'success',
          data: {id: result.insertId}
      });
  } catch (error) {
      console.error('Error creating bericht:', error);
      return res.status(500).json({
          status: 'error',
          message: 'Internal Server Error'
      });
  }
};