import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import axios from "axios";
import { validationResult } from "express-validator";

const isValidIp = (ip: string): boolean => {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Regex = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;

  if (!ipv4Regex.test(ip) && !ipv6Regex.test(ip)) {
    return false;
  }

  if (ipv4Regex.test(ip)) {
    const segments = ip.split(".").map(Number);
    for (const segment of segments) {
      if (segment < 0 || segment > 255) {
        return false;
      }
    }
  }

  return true;
};

export const getGeoInfo = async (req: Request, res: Response) => {
  try {
    const ip = req.params.ip;
    const userId = (req as any).user.userId;

    if (ip && !isValidIp(ip)) {
      return res.status(400).json({ message: "Invalid IP address format" });
    }

    const targetIp = ip || req.ip;
    const url = `https://ipinfo.io/${targetIp}/geo`;

    const response = await axios.get(url);
    const geoData = response.data;

    console.log("user: ", userId);
    console.log(ip);
    console.log(geoData);
    if (ip) {
      await prisma.searchHistory.create({
        data: {
          userId: userId,
          ipAddress: geoData.ip,
          city: geoData.city,
          region: geoData.region,
          country: geoData.country,
          loc: geoData.loc,
        },
      });
    }

    res.json(geoData);
  } catch (error: any) {
    if (error.reponse?.status === 404) {
      return res.status(404).json({ message: "IP address not found" });
    }

    console.error("Geo info retrieval error:", error);
    res
      .status(500)
      .json({ message: "Failed to fetch geolocation information" });
  }
};

export const getSearchHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;

    const history = await prisma.searchHistory.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    res.json({ history });
  } catch (error) {
    console.error("Get search history error:", error);
    res.status(500).json({ message: "Failed to fetch search history" });
  }
};

export const deleteSearchHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const id = req.params.id!;
    const historyItem = await prisma.searchHistory.findFirst({
      where: { id, userId },
    });

    if (!historyItem) {
      return res.status(404).json({ message: "History item not found" });
    }

    await prisma.searchHistory.delete({
      where: { id },
    });

    res.json({ message: "History item deleted successfully" });
  } catch (error) {
    console.log("Delete search history error:", error);
    res.status(500).json({ message: "Failed to delete history item" });
  }
};

export const deleteMultipleSearchHistory = async (
  req: Request,
  res: Response
) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
    }

    const userId = (req as any).user.userId;
    const ids = (req as any).body.ids;
    const result = await prisma.searchHistory.deleteMany({
      where: { userId, id: { in: ids } },
    });

    res.json({
      message: `Deleted ${result.count} history items successfully`,
      count: result.count,
    });
  } catch (error) {
    console.log("Clear search history error:", error);
    res.status(500).json({ message: "Failed to clear search history" });
  }
};
