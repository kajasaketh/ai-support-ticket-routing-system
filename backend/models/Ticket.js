const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },

  // AI generated fields
  category: {
    type: String,
    enum: ["Billing", "Technical", "Account", "General"],
    default: "General"
  },
  priority: {
    type: String,
    enum: ["High", "Medium", "Low"],
    default: "Low"
  },
  assignedQueue: {
    type: String,
    default: "Unassigned"
  },

  status: {
    type: String,
    enum: ["Open", "In Progress", "Closed"],
    default: "Open"
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Ticket", ticketSchema);
