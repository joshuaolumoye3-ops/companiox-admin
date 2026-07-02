import { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { ChevronLeft } from "lucide-react";

type Extra = {
  id: string;
  icon: string;
  name: string;
  price: string;
  priceType: string;
  duration: string;
  durationMinutes: string;
  availableOn: string[];
  bookingsMtd: number;
  status: "Active" | "Inactive";
};

const ALL_SERVICES = ["Apartment", "Office", "End-of-Tenancy"];

const EXTRAS: Extra[] = [
  {
    id: "window-cleaning",
    icon: "",
    name: "Window Cleaning",
    price: "€5.00",
    priceType: "Per window",
    duration: "+15 min",
    durationMinutes: "15",
    availableOn: ["Apartment", "Office"],
    bookingsMtd: 84,
    status: "Active",
  },
  {
    id: "oven-cleaning",
    icon: "",
    name: "Oven Cleaning",
    price: "€15.00",
    priceType: "Flat rate",
    duration: "+30 min",
    durationMinutes: "30",
    availableOn: ["Apartment"],
    bookingsMtd: 67,
    status: "Active",
  },
  {
    id: "fridge-cleaning",
    icon: "",
    name: "Fridge Cleaning",
    price: "€10.00",
    priceType: "Flat rate",
    duration: "+20 min",
    durationMinutes: "20",
    availableOn: ["Apartment"],
    bookingsMtd: 42,
    status: "Active",
  },
  {
    id: "inside-cabinet-clean",
    icon: "",
    name: "Inside Cabinet Clean",
    price: "€12.00",
    priceType: "Flat rate",
    duration: "+20 min",
    durationMinutes: "20",
    availableOn: ["Apartment", "End-of-Tenancy"],
    bookingsMtd: 28,
    status: "Active",
  },
  {
    id: "laundry",
    icon: "",
    name: "Laundry",
    price: "€20.00",
    priceType: "Per load",
    duration: "+45 min",
    durationMinutes: "45",
    availableOn: ["Apartment"],
    bookingsMtd: 19,
    status: "Active",
  },
  {
    id: "balcony-cleaning",
    icon: "",
    name: "Balcony Cleaning",
    price: "€8.00",
    priceType: "Flat rate",
    duration: "+15 min",
    durationMinutes: "15",
    availableOn: ["Apartment"],
    bookingsMtd: 14,
    status: "Active",
  },
];

export function ServicesPage() {
  const [extras] = useState(EXTRAS);
  const [selectedId, setSelectedId] = useState(extras[0].id);

  const selected = extras.find((e) => e.id === selectedId) ?? extras[0];

  const [name, setName] = useState(selected.name);
  const [price, setPrice] = useState(selected.price.replace("€", ""));
  const [priceType, setPriceType] = useState(selected.priceType);
  const [minutes, setMinutes] = useState(selected.durationMinutes);
  const [availableOn, setAvailableOn] = useState<string[]>(
    selected.availableOn,
  );
  const [status, setStatus] = useState<"Active" | "Inactive">(selected.status);

  function selectExtra(extra: Extra) {
    setSelectedId(extra.id);
    setName(extra.name);
    setPrice(extra.price.replace("€", ""));
    setPriceType(extra.priceType);
    setMinutes(extra.durationMinutes);
    setAvailableOn(extra.availableOn);
    setStatus(extra.status);
  }

  function toggleService(service: string) {
    setAvailableOn((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service],
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm">
        <Link
          to="/services"
          className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
        >
          <ChevronLeft size={16} />
          Services
        </Link>
        <span className="text-text-muted">/</span>
        <span className="font-semibold text-text-primary">Extras Manager</span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">
          Extras Management
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          {extras.length} extras across all services
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between border-b border-border p-5 pb-4">
            <h3 className="font-semibold text-text-primary">All Extras</h3>
            <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-secondary">
              {extras.length} total
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                  <th className="px-5 py-2 font-semibold">Extra Name</th>
                  <th className="px-5 py-2 font-semibold">Price</th>
                  <th className="px-5 py-2 font-semibold">Duration Added</th>
                  <th className="px-5 py-2 font-semibold">Available On</th>
                  <th className="px-5 py-2 font-semibold">Bookings (MTD)</th>
                </tr>
              </thead>
              <tbody>
                {extras.map((e) => (
                  <tr
                    key={e.id}
                    onClick={() => selectExtra(e)}
                    className={clsx(
                      "cursor-pointer border-t border-border transition-colors",
                      e.id === selectedId
                        ? "bg-sky-50"
                        : "hover:bg-surface-muted",
                    )}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2 font-medium text-text-primary">
                        <span>{e.icon}</span>
                        {e.name}
                      </div>
                    </td>
                    <td className="px-5 py-3 font-medium text-text-primary">
                      +{e.price}
                      {e.priceType === "Per window" && "/window"}
                      {e.priceType === "Per load" && "/load"}
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {e.duration}
                    </td>
                    <td className="px-5 py-3 text-text-secondary">
                      {e.availableOn.join(", ")}
                    </td>
                    <td className="px-5 py-3 font-medium text-text-primary">
                      {e.bookingsMtd}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl bg-surface border border-border p-5">
          <h3 className="mb-4 font-semibold text-text-primary">
            Add / Edit Extra
          </h3>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Extra Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Price
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-muted">
                    €
                  </span>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-lg border border-border bg-surface px-7 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Price Type
                </label>
                <select
                  value={priceType}
                  onChange={(e) => setPriceType(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
                >
                  <option>Flat rate</option>
                  <option>Per window</option>
                  <option>Per load</option>
                  <option>Per hour</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Time Added (minutes)
              </label>
              <input
                type="text"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Available on Services
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_SERVICES.map((s) => {
                  const isSelected = availableOn.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleService(s)}
                      className={clsx(
                        "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                        isSelected
                          ? "bg-brand-blue text-white"
                          : "border border-border bg-surface text-text-secondary hover:bg-surface-muted",
                      )}
                    >
                      {s} {isSelected && "✓"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
                Status
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "Active" | "Inactive")
                }
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <button
              type="button"
              className="w-full rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark"
            >
              Save Extra
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
