const express = require("express");
const Ticket = require("../models/Ticket");
const classifyTicket = require("../services/geminiService");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, title, description } = req.body;

    if (!name || !email || !title || !description) {
      return res.status(400).json({ message: "All fields required" });
    }

    const aiResult = await classifyTicket(
      title + ". " + description
    );

    let assignedQueue = "General Support";
    if (aiResult.category === "Billing") assignedQueue = "Billing Team";
    if (aiResult.category === "Technical") assignedQueue = "Tech Support";
    if (aiResult.category === "Account") assignedQueue = "Account Team";

    const ticket = await Ticket.create({
      name,
      email,
      title,
      description,
      category: aiResult.category,
      priority: aiResult.priority,
      assignedQueue,
    });

    res.status(201).json({
      message: "Ticket created & classified (Gemini)",
      ticket,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
