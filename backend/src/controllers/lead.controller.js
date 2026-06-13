import { asyncHandler } from "../utils/asyncHandler.js";
import { createLead, listLeadsForAgent } from "../services/lead.service.js";

export const createLeadController = asyncHandler(async (req, res) => {
  const { name, email, phone, message, propertyId } = req.body;
  if (!name || !email || !propertyId) {
    return res.status(400).json({ message: "Name, email, and propertyId are required" });
  }

  const lead = await createLead({ name, email, phone, message, propertyId });
  res.status(201).json(lead);
});

export const listLeadsController = asyncHandler(async (req, res) => {
  const leads = await listLeadsForAgent(req.user.id);
  res.json(leads);
});
