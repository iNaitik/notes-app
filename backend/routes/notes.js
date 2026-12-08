import express from "express"
import pool from "../db.js";
import { broadcast } from "../sse.js";

const router = express.Router()


//{
//     rows: [
//         {
//             id: 2,
//             title: "Node.js",
//             content: "Learn Node.js",
//             date: "2026-12-06"
//         }
//     ],
//     rowCount: 1
// }

router.get("/", async(req,res,next) => {
    try{
        const result = await pool.query("SELECT * FROM notes ORDER BY id ASC");
        res.json(result.rows);
    } catch (err) {
        next(err);
    }
});

router.get("/count", async(req,res,next) => {
    try{
        const result = await pool.query("SELECT COUNT(*) AS count FROM notes");
        const count = Number(result.rows[0].count);

        res.json({count});
    }catch(err) {
        next(err);
    }

})

router.get("/:id", async(req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
        return res.status(400).json({error: "Invalid note ID"});
    }

    try{
        const result = await pool.query("SELECT * FROM notes WHERE id = $1", [id]);
        if(result.rowCount === 0){
            return res.status(404).json({error: "Note not found"});
        }
        res.json(result.rows[0]);
    }catch(err) {
        next(err);
    }

});

router.post("/", async (req, res, next) => {
    const { title, content } = req.body ?? {};

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            error: "Invalid title"
        });
    }

    if (title.trim().length > 255) {
        return res.status(400).json({
            error: "Title cannot exceed 255 characters"
        });
    }

    if (typeof content !== "string" || !content.trim()) {
        return res.status(400).json({
            error: "Invalid content"
        });
    }

    try {
        const result = await pool.query(
            `INSERT INTO notes (title, content)
             VALUES ($1, $2)
             RETURNING *`,
            [title.trim(), content.trim()]
        );

        const newNote = result.rows[0];

        broadcast({
            type: "note_created",
            id: newNote.id
        });

        res.status(201).json(result.rows[0]);
    } catch (err) {
        next(err);
    }
});

// Update a note by ID
router.patch("/:id",async(req,res,next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
        return res.status(400).json({error: "Invalid note ID"});
    }

    const { title, content } = req.body ?? {};
    if (title === undefined && content === undefined) {
        return res.status(400).json({
            error: "Provide at least one field to update"
        });
    }

    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                error: "Invalid title"
            });
        }

        if (title.trim().length > 255) {
            return res.status(400).json({
                error: "Title cannot exceed 255 characters"
            });
        }
    }

    if (content !== undefined) {
        if (typeof content !== "string" || !content.trim()) {
            return res.status(400).json({
                error: "Invalid content"
            });
        }
    }
    try {
        const result = await pool.query(
            `UPDATE notes
             SET 
                title = COALESCE($1, title), 
                content = COALESCE($2, content)
             WHERE id = $3
             RETURNING *`,
            [
                title?.trim() ?? null,
                content?.trim() ?? null,
                id
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({error: "Note not found"});
        }

        const updatedNote = result.rows[0];
        broadcast({
            type: "note_updated",
            id: updatedNote.id
        });

        res.json(result.rows[0]);
    } catch (err) {
        next(err);
    }

})

router.delete("/:id", async (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
        return res.status(400).json({
            error: "Invalid note ID"
        });
    }

    try {
        const result = await pool.query(
            "DELETE FROM notes WHERE id = $1",
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: "Note not found"
            });
        }
        
        broadcast({
            type: "note_deleted",
            id: id
        });

        res.status(204).end();
    } catch (err) {
        next(err);
    }
});

export default router;