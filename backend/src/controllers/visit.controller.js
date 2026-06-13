import { asyncHandler } from "../utils/asyncHandler.js";
import { getPropertyById } from "../services/property.service.js";
import { createVisit, listVisitsForAgent, updateVisitStatus } from "../services/visit.service.js";
import { notifyAutomationWebhook, sendVisitConfirmationEmail } from "../services/automation.service.js";

export const createVisitController = asyncHandler(async (req, res) => {
  const { propertyId, clientName, clientEmail, date, time } = req.body;
  if (!propertyId || !clientName || !date || !time) {
    return res.status(400).json({ message: "propertyId, clientName, date and time are required" });
  }

  const property = await getPropertyById(propertyId);
  if (!property) return res.status(404).json({ message: "Property not found" });

  const visit = await createVisit({ propertyId, clientName, clientEmail, date, time });

  await Promise.all([
    sendVisitConfirmationEmail({
      to: clientEmail,
      clientName,
      propertyTitle: property.title,
      date,
      time,
    }),
    notifyAutomationWebhook({
      event: "visit.requested",
      visit,
      property,
      agentId: property.agent_id,
    }),
  ]);

  res.status(201).json(visit);
});

export const listVisitsController = asyncHandler(async (req, res) => {
  const visits = await listVisitsForAgent(req.user.id);
  res.json(visits);
});

export const updateVisitController = asyncHandler(async (req, res) => {
  const { status, date, time } = req.body;
  if (!status) return res.status(400).json({ message: "status is required" });

  const visit = await updateVisitStatus({
    visitId: req.params.id,
    agentId: req.user.id,
    status,
    date,
    time,
  });

  if (!visit) return res.status(404).json({ message: "Visit not found" });

  await notifyAutomationWebhook({ event: "visit.updated", visit });
  res.json(visit);
});
