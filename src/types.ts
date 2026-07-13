export type LinkStatus = "Active" | "Expired";

export type ShortLink = {
  id: number;
  title: string;
  originalUrl: string;
  shortCode: string;
  createdAt: string;
  expiresAt: string;
  clicks: number;
  status: LinkStatus;
};

export type GeoStat = {
  country: string;
  clicks: number;
};

export type ClickPoint = {
  label: string;
  clicks: number;
};

export type AnalyticsData = {
  weeklyClicks: ClickPoint[];
  geoStats: GeoStat[];
};
