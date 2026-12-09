
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET - All registrations, with optional event filter
router.get("/", (req, res) => {
    let sql = "SELECT * FROM registrations";
    let params = [];

    if (req.query.eventName) {
        sql += " WHERE event_name = ?";
        params.push(req.query.eventName);
    }

    sql += " ORDER BY id DESC";

    db.query(sql, params, (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.json(result);
    });
});

// GET - Event-wise participant counts
router.get("/counts", (req, res) => {
    const sql = `
        SELECT event_name, event_category,
        COUNT(*) AS participant_count
        FROM registrations
        GROUP BY event_name, event_category
        ORDER BY event_name
    `;

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.json(result);
    });
});

// POST - Add registration
router.post("/", (req, res) => {
    const {
        student_id,
        student_name,
        email,
        event_name,
        event_category
    } = req.body;

    if (!student_id || !student_name || !email ||
        !event_name || !event_category) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO registrations
        (student_id, student_name, email, event_name, event_category)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        student_id,
        student_name,
        email,
        event_name,
        event_category
    ], (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "This student is already registered for this event!"
                });
            }

            return res.status(500).json({ message: err.message });
        }

        res.status(201).json({
            message: "Registration added successfully",
            id: result.insertId
        });
    });
});

// PUT - Update registration
router.put("/:id", (req, res) => {
    const {
        student_id,
        student_name,
        email,
        event_name,
        event_category
    } = req.body;

    if (!student_id || !student_name || !email ||
        !event_name || !event_category) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        UPDATE registrations
        SET student_id = ?,
            student_name = ?,
            email = ?,
            event_name = ?,
            event_category = ?
        WHERE id = ?
    `;

    db.query(sql, [
        student_id,
        student_name,
        email,
        event_name,
        event_category,
        req.params.id
    ], (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "This student is already registered for this event!"
                });
            }

            return res.status(500).json({ message: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        res.json({ message: "Registration updated successfully" });
    });
});

// DELETE - Delete registration
router.delete("/:id", (req, res) => {
    db.query(
        "DELETE FROM registrations WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Registration not found"
                });
            }

            res.json({ message: "Registration deleted successfully" });
        }
    );
});

module.exports = router;
