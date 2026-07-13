import type { ShortLink } from "../types";
import { formatDate, formatNumber } from "../utils/format";

type LinksTableProps = {
  links: ShortLink[];
  selectedLinkId: number;
  onSelect: (id: number) => void;
};

export function LinksTable({ links, selectedLinkId, onSelect }: LinksTableProps) {
  return (
    <section className="panel table-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Links</p>
          <h2>Created short URLs</h2>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Short URL</th>
              <th>Expires</th>
              <th>Clicks</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {links.map((link) => (
              <tr
                className={link.id === selectedLinkId ? "selected-row" : ""}
                key={link.id}
                onClick={() => onSelect(link.id)}
              >
                <td>
                  <strong>{link.title}</strong>
                  <small>{link.originalUrl}</small>
                </td>
                <td>short.ly/{link.shortCode}</td>
                <td>{formatDate(link.expiresAt)}</td>
                <td>{formatNumber(link.clicks)}</td>
                <td>
                  <span className={`status ${link.status.toLowerCase()}`}>
                    {link.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
