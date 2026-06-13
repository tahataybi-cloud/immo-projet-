import { asyncHandler } from "../utils/asyncHandler.js";
import { getDashboardStats, getMonthlyAnalytics, getTopViewedProperties } from "../services/analytics.service.js";

export const getDashboardController = asyncHandler(async (req, res) => {
  const [stats, topProperties, monthly] = await Promise.all([
    getDashboardStats(req.user.id),
    getTopViewedProperties(req.user.id),
    getMonthlyAnalytics(req.user.id),
  ]);

  res.json({ stats, topProperties, monthly });
});
