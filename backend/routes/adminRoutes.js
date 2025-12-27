const express = require("express");
const Ticket = require("../models/Ticket");

const router = express.Router();

/**
 * GET all tickets
 */
router.get("/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET metrics
 */
router.get("/metrics", async (req, res) => {
  try {
    const totalTickets = await Ticket.countDocuments();

    const byCategory = await Ticket.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
    ]);

    const byPriority = await Ticket.aggregate([
      { $group: { _id: "$priority", count: { $sum: 1 } } },
    ]);

    const byStatus = await Ticket.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    res.json({
      totalTickets,
      byCategory,
      byPriority,
      byStatus,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE ticket status
router.put("/tickets/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["Open", "In Progress", "Closed"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      message: "Ticket status updated",
      ticket,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;
