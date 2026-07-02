import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import {
  FileText,
  ScrollText,
  ShieldCheck,
  Info,
  Handshake,
  Info as InfoIcon,
} from "lucide-react";

type LegalPage = {
  key: string;
  label: string;
  updated: string;
  icon: typeof FileText;
};

const PAGES: LegalPage[] = [
  {
    key: "impressum",
    label: "Impressum",
    updated: "Updated 1 Jun 2025",
    icon: FileText,
  },
  {
    key: "agb",
    label: "AGB (Terms)",
    updated: "Updated 1 Jun 2025",
    icon: ScrollText,
  },
  {
    key: "datenschutz",
    label: "Datenschutz",
    updated: "Updated 1 Jun 2025",
    icon: ShieldCheck,
  },
  {
    key: "hinweis",
    label: "Hinweis (Booking)",
    updated: "Updated 1 Jun 2025",
    icon: Info,
  },
  {
    key: "partnervertrag",
    label: "Partnervertrag",
    updated: "Updated 1 Jun 2025",
    icon: Handshake,
  },
];

function LegalFaqTabs() {
  return (
    <div className="flex items-center gap-2">
      <Link
        to="/legal-faq"
        className="rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white"
      >
        Legal Pages
      </Link>
      <Link
        to="/legal-faq/faq"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
      >
        FAQ Manager
      </Link>
    </div>
  );
}

export function LegalPagesPage() {
  const [selected, setSelected] = useState("impressum");

  const [companyName, setCompanyName] = useState(
    "K&M Gebäude-und Hausmeisterservice",
  );
  const [owner, setOwner] = useState("Kingsley Madila");
  const [legalForm, setLegalForm] = useState("Einzelunternehmen");
  const [address, setAddress] = useState(
    "Schöpplerstr. 14, 86154 Augsburg, Germany",
  );
  const [email, setEmail] = useState("info@kmreinigung.de");
  const [phone, setPhone] = useState("+49 821 45095341");
  const [additionalContent, setAdditionalContent] = useState(
    "Responsible for content according to § 55 para. 2 RStV: Kingsley Madila\nDispute resolution: We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
  );

  const [genericBody, setGenericBody] = useState(
    "Edit this page's content here. Supports basic formatting shown in the app and on the website.",
  );

  const selectedPage = PAGES.find((p) => p.key === selected)!;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Legal Pages</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Edit content displayed in the app and website
          </p>
        </div>
        <LegalFaqTabs />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_2fr]">
        <div className="rounded-xl bg-surface border border-border">
          <h3 className="border-b border-border p-5 pb-4 font-semibold text-text-primary">
            Pages
          </h3>
          <div className="p-2">
            {PAGES.map((p) => {
              const Icon = p.icon;
              const isSelected = p.key === selected;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setSelected(p.key)}
                  className={clsx(
                    "flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors",
                    isSelected
                      ? "bg-brand-blue text-white"
                      : "hover:bg-surface-muted",
                  )}
                >
                  <Icon
                    size={16}
                    className={clsx(
                      "mt-0.5 shrink-0",
                      isSelected ? "text-white" : "text-text-secondary",
                    )}
                  />
                  <div>
                    <p
                      className={clsx(
                        "text-sm font-semibold",
                        isSelected ? "text-white" : "text-text-primary",
                      )}
                    >
                      {p.label}
                    </p>
                    <p
                      className={clsx(
                        "text-xs",
                        isSelected ? "text-white/70" : "text-text-muted",
                      )}
                    >
                      {p.updated}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold text-text-primary">
              Editing: {selectedPage.label}
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted"
              >
                Preview in App
              </button>
              <button
                type="button"
                className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-brand-blue-dark"
              >
                Save Changes
              </button>
            </div>
          </div>

          <div className="mt-4 flex gap-2 rounded-lg bg-sky-50 p-3 text-sm">
            <InfoIcon size={15} className="mt-0.5 shrink-0 text-brand-blue" />
            <p className="text-text-secondary">
              This page is shown in the app under Settings → Legal Notice. Any
              changes are live immediately after saving.
            </p>
          </div>

          {selected === "impressum" ? (
            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Owner
                  </label>
                  <input
                    type="text"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Legal Form
                  </label>
                  <input
                    type="text"
                    value={legalForm}
                    onChange={(e) => setLegalForm(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Additional Content (HTML supported)
                </label>
                <textarea
                  value={additionalContent}
                  onChange={(e) => setAdditionalContent(e.target.value)}
                  rows={4}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
            </div>
          ) : (
            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Page Content (HTML supported)
              </label>
              <textarea
                value={genericBody}
                onChange={(e) => setGenericBody(e.target.value)}
                rows={10}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
