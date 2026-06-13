import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createProperty,
  deleteProperty,
  getPropertyById,
  incrementPropertyView,
  listProperties,
  updateProperty,
} from "../services/property.service.js";

export const createPropertyController = asyncHandler(async (req, res) => {
  const files = req.files || [];
  const images = files.map((f) => `/uploads/${f.filename}`);

  const property = await createProperty({
    ...req.body,
    price: Number(req.body.price),
    size: Number(req.body.size),
    bedrooms: Number(req.body.bedrooms) || 0,
    images,
    status: req.body.status || "available",
    agentId: req.user.id,
  });

  res.status(201).json(property);
});

export const listPropertiesController = asyncHandler(async (req, res) => {
  const properties = await listProperties(req.query);
  res.json(properties);
});

export const listMyPropertiesController = asyncHandler(async (req, res) => {
  const properties = await listProperties({ ...req.query, agentId: req.user.id });
  res.json(properties);
});

export const getPropertyController = asyncHandler(async (req, res) => {
  const property = await getPropertyById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });

  await incrementPropertyView(req.params.id);
  res.json(property);
});

export const updatePropertyController = asyncHandler(async (req, res) => {
  const existing = await getPropertyById(req.params.id);
  if (!existing) return res.status(404).json({ message: "Property not found" });

  const files = req.files || [];
  const newImages = files.map((f) => `/uploads/${f.filename}`);
  const providedImages = req.body.existingImages
    ? Array.isArray(req.body.existingImages)
      ? req.body.existingImages
      : [req.body.existingImages]
    : [];

  const property = await updateProperty(req.params.id, req.user.id, {
    title: req.body.title || existing.title,
    description: req.body.description || existing.description,
    price: Number(req.body.price || existing.price),
    location: req.body.location || existing.location,
    size: Number(req.body.size || existing.size),
    type: req.body.type || existing.type,
    bedrooms: req.body.bedrooms !== undefined ? Number(req.body.bedrooms) : existing.bedrooms,
    status: req.body.status || existing.status,
    images: [...providedImages, ...newImages],
  });

  if (!property) return res.status(403).json({ message: "Forbidden" });
  res.json(property);
});

export const deletePropertyController = asyncHandler(async (req, res) => {
  const deleted = await deleteProperty(req.params.id, req.user.id);
  if (!deleted) return res.status(404).json({ message: "Property not found" });
  res.json({ message: "Property deleted" });
});
