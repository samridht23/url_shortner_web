import { useState } from "react";
import type { ShortLink } from "../types";

type CreateLinkFormProps = {
  onCreate: (link: {
    title: string;
    originalUrl: string;
    shortCode: string;
    expiresAt: string;
  }) => Promise<ShortLink>;
};

export function CreateLinkForm({ onCreate }: CreateLinkFormProps) {
  const [title, setTitle] = useState("");
  const [originalUrl, setOriginalUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!title || !originalUrl || !customAlias || !expiresAt) {
      setError("Please fill all fields.");
      return;
    }

    try {
      setIsSaving(true);
      await onCreate({
        title,
        originalUrl,
        shortCode: customAlias,
        expiresAt,
      });

      setTitle("");
      setOriginalUrl("");
      setCustomAlias("");
      setExpiresAt("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create link");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Create</p>
          <h2>New short link</h2>
        </div>
      </div>

      <form className="link-form" onSubmit={handleSubmit}>
        <label>
          Link title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Marketing campaign"
          />
        </label>
        <label>
          Long URL
          <input
            value={originalUrl}
            onChange={(event) => setOriginalUrl(event.target.value)}
            placeholder="https://example.com/very/long/url"
          />
        </label>
        <div className="form-row">
          <label>
            Custom alias
            <input
              value={customAlias}
              onChange={(event) => setCustomAlias(event.target.value)}
              placeholder="my-link"
            />
          </label>
          <label>
            Expiry date
            <input
              type="date"
              value={expiresAt}
              onChange={(event) => setExpiresAt(event.target.value)}
            />
          </label>
        </div>
        {error && <p className="error-text">{error}</p>}

        <button className="primary-button" type="submit" disabled={isSaving}>
          {isSaving ? "Creating..." : "Create short link"}
        </button>
      </form>
    </section>
  );
}
