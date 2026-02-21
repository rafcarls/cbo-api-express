const db = require("../config/db");

exports.getAll = (req, res) => {
    db.all("SELECT * FROM ocupacao", (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
};

exports.get = (req, res) => {
    const { codigo } = req.params;

    db.get("SELECT * FROM ocupacao WHERE codigo = ?", [codigo], (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ erro: "Ocupação não encontrada." });
        res.json(row);
    });
};
