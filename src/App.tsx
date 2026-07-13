import { useEffect, useMemo, useState } from "react";
import { createLink, getAnalytics, getLinks, login } from "./api/client";
import { AnalyticsPanel } from "./components/AnalyticsPanel";
import { CreateLinkForm } from "./components/CreateLinkForm";
import { Header } from "./components/Header";
import { LinksTable } from "./components/LinksTable";
import { LoginPanel } from "./components/LoginPanel";
import { StatsCards } from "./components/StatsCards";
import type { AnalyticsData, ShortLink } from "./types";

const emptyAnalytics: AnalyticsData = {
  weeklyClicks: [
    { label: "Mon", clicks: 0 },
    { label: "Tue", clicks: 0 },
    { label: "Wed", clicks: 0 },
    { label: "Thu", clicks: 0 },
    { label: "Fri", clicks: 0 },
    { label: "Sat", clicks: 0 },
    { label: "Sun", clicks: 0 },
  ],
  geoStats: [],
};

export default function App() {
  const [token, setToken] = useState("");
  const [links, setLinks] = useState<ShortLink[]>([]);
  const [selectedLinkId, setSelectedLinkId] = useState<number | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData>(emptyAnalytics);
  const [pageError, setPageError] = useState("");

  const selectedLink = useMemo(
    () => links.find((link) => link.id === selectedLinkId) ?? links[0],
    [links, selectedLinkId],
  );

  useEffect(() => {
    if (!token) {
      return;
    }

    async function loadLinks() {
      try {
        const data = await getLinks(token);
        setLinks(data);
        setSelectedLinkId(data[0]?.id ?? null);
      } catch (err) {
        setPageError(err instanceof Error ? err.message : "Could not load links");
      }
    }

    void loadLinks();
  }, [token]);

  useEffect(() => {
    if (!token || !selectedLink) {
      setAnalytics(emptyAnalytics);
      return;
    }

    async function loadAnalytics() {
      try {
        const data = await getAnalytics(token, selectedLink.id);
        setAnalytics(data);
      } catch (err) {
        setPageError(err instanceof Error ? err.message : "Could not load analytics");
      }
    }

    void loadAnalytics();
  }, [token, selectedLink]);

  async function handleLogin(email: string, password: string) {
    const jwt = await login(email, password);
    setToken(jwt);
  }

  async function handleCreateLink(payload: {
    title: string;
    originalUrl: string;
    shortCode: string;
    expiresAt: string;
  }) {
    const newLink = await createLink(token, payload);
    setLinks((currentLinks) => [newLink, ...currentLinks]);
    setSelectedLinkId(newLink.id);
    return newLink;
  }

  if (!token) {
    return <LoginPanel onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Header userName="Samridh" />
      <StatsCards links={links} />
      {pageError && <p className="error-text">{pageError}</p>}

      <main className="dashboard-grid">
        <CreateLinkForm onCreate={handleCreateLink} />
        {selectedLink ? (
          <AnalyticsPanel
            link={selectedLink}
            weeklyClicks={analytics.weeklyClicks}
            geoStats={analytics.geoStats}
          />
        ) : (
          <section className="panel empty-panel">Create your first short link.</section>
        )}
        {selectedLink && (
          <LinksTable
            links={links}
            selectedLinkId={selectedLink.id}
            onSelect={setSelectedLinkId}
          />
        )}
      </main>
    </div>
  );
}
