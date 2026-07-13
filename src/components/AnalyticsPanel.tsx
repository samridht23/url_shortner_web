import type { ClickPoint, GeoStat, ShortLink } from "../types";
import { formatNumber } from "../utils/format";

type AnalyticsPanelProps = {
  link: ShortLink;
  weeklyClicks: ClickPoint[];
  geoStats: GeoStat[];
};

export function AnalyticsPanel({
  link,
  weeklyClicks,
  geoStats,
}: AnalyticsPanelProps) {
  const maxClicks = Math.max(1, ...weeklyClicks.map((point) => point.clicks));

  return (
    <section className="panel analytics-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Simple analytics</p>
          <h2>{link.title}</h2>
        </div>
        <span className="status active">{formatNumber(link.clicks)} clicks</span>
      </div>

      <div className="analytics-grid">
        <div>
          <h3>Weekly clicks</h3>
          <div className="bar-chart" aria-label="Weekly click chart">
            {weeklyClicks.map((point) => (
              <div className="bar-item" key={point.label}>
                <div
                  className="bar"
                  style={{ height: `${(point.clicks / maxClicks) * 100}%` }}
                  title={`${point.clicks} clicks`}
                />
                <span>{point.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3>Top countries</h3>
          <ul className="geo-list">
            {geoStats.length === 0 && <li>No clicks yet</li>}
            {geoStats.map((stat) => (
              <li key={stat.country}>
                <span>{stat.country}</span>
                <strong>{formatNumber(stat.clicks)}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>QR preview</h3>
          <div className="qr-box" aria-label="QR code preview">
            {Array.from({ length: 49 }).map((_, index) => (
              <span
                className={(index + link.shortCode.length) % 3 === 0 ? "dark" : ""}
                key={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
