import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { ChevronLeft, Loader2, Plus, Trash2 } from "lucide-react";
import {
  useServices,
  useCreateService,
  useUpdateService,
  useDeleteService,
  useExtras,
  useCreateExtra,
  useUpdateExtra,
  useDeleteExtra,
} from "./useServices";
import type { Service, Extra } from "./types";

function formatMoney(value: number) {
  return `€${value}`;
}

function formatPriceInputValue(value: number | null | undefined): string {
  return value == null ? "" : String(value);
}

function parseMoneyToMinorUnits(value: string): number | null {
  const n = Number(value);
  if (Number.isNaN(n) || n < 0) return null;
  return Math.round(n);
}

// ---------------- Service form (create/edit top-level service) ----------------

type ServiceFormState = {
  name: string;
  deutschName: string;
  deutschDescription: string;
  description: string;
  basePrice: string;
  category: string;
  isActive: boolean;
};

const EMPTY_SERVICE_FORM: ServiceFormState = {
  name: "",
  deutschName: "",
  deutschDescription: "",
  description: "",
  basePrice: "",
  category: "",
  isActive: true,
};

function serviceToForm(s: Service): ServiceFormState {
  return {
    name: s.name,
    deutschName: s.deutsch_service_name ?? "",
    deutschDescription: s.deutsch_description ?? "",
    description: s.description ?? "",
    basePrice: formatPriceInputValue(s.base_price),
    category: s.category ?? "",
    isActive: s.is_active,
  };
}

function ServiceFormPanel({
  editingService,
  onDoneEditing,
}: {
  editingService: Service | null;
  onDoneEditing: () => void;
}) {
  const [form, setForm] = useState<ServiceFormState>(EMPTY_SERVICE_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  const createMutation = useCreateService();
  const updateMutation = useUpdateService();

  useEffect(() => {
    setForm(editingService ? serviceToForm(editingService) : EMPTY_SERVICE_FORM);
    setFormError(null);
  }, [editingService]);

  const isSaving = createMutation.isPending || updateMutation.isPending;

  async function handleSave() {
    setFormError(null);

    if (!form.name.trim()) {
      setFormError("Name is required.");
      return;
    }
    const basePrice = parseMoneyToMinorUnits(form.basePrice);
    if (basePrice === null) {
      setFormError("Base price must be a valid non-negative number.");
      return;
    }

    try {
      if (editingService) {
        await updateMutation.mutateAsync({
          id: editingService.id,
          payload: {
            name: form.name.trim(),
            description: form.description.trim() || null,
            deutsch_service_name: form.deutschName.trim() || null,
            deutsch_description: form.deutschDescription.trim() || null,
            base_price: basePrice,
            category: form.category.trim() || null,
            is_active: form.isActive,
          },
        });
      } else {
        await createMutation.mutateAsync({
          name: form.name.trim(),
          description: form.description.trim() || null,
          deutsch_service_name: form.deutschName.trim() || null,
          deutsch_description: form.deutschDescription.trim() || null,
          base_price: basePrice,
          category: form.category.trim() || null,
        });
      }
      onDoneEditing();
      setForm(EMPTY_SERVICE_FORM);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Failed to save service.",
      );
    }
  }

  return (
    <div className="rounded-xl bg-surface border border-border p-5">
      <h3 className="mb-4 font-semibold text-text-primary">
        {editingService ? "Edit Service" : "Add New Service"}
      </h3>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Service Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            German Name
          </label>
          <input
            type="text"
            value={form.deutschName}
            onChange={(e) => setForm((f) => ({ ...f, deutschName: e.target.value }))}
            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            rows={2}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            German Description
          </label>
          <textarea
            value={form.deutschDescription}
            onChange={(e) =>
              setForm((f) => ({ ...f, deutschDescription: e.target.value }))
            }
            rows={2}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Base Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-muted">
                €
              </span>
              <input
                type="text"
                value={form.basePrice}
                onChange={(e) =>
                  setForm((f) => ({ ...f, basePrice: e.target.value }))
                }
                className="w-full rounded-lg border border-border bg-surface px-7 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Category
            </label>
            <input
              type="text"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value }))
              }
              placeholder="residential, commercial…"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
        </div>

        {editingService && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Status
            </label>
            <select
              value={form.isActive ? "Active" : "Inactive"}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  isActive: e.target.value === "Active",
                }))
              }
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        )}

        {formError && <p className="text-sm text-danger">{formError}</p>}

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving && <Loader2 size={15} className="animate-spin" />}
            {editingService ? "Save Changes" : "Create Service"}
          </button>
          {editingService && (
            <button
              type="button"
              onClick={onDoneEditing}
              className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-muted"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- Extra form (create/edit extra for selected service) ----------------

type ExtraFormState = {
  name: string;
  deutschName: string;
  price: string;
  minutes: string;
  isActive: boolean;
};

const EMPTY_EXTRA_FORM: ExtraFormState = {
  name: "",
  deutschName: "",
  price: "",
  minutes: "",
  isActive: true,
};

function extraToForm(e: Extra): ExtraFormState {
  return {
    name: e.name,
    deutschName: e.deutsch_extra_name ?? "",
    price: formatPriceInputValue(e.price),
    minutes: "",
    isActive: e.is_active,
  };
}

function ExtraFormPanel({
  serviceId,
  editingExtra,
  onDoneEditing,
}: {
  serviceId: string;
  editingExtra: Extra | null;
  onDoneEditing: () => void;
}) {
  const [form, setForm] = useState<ExtraFormState>(EMPTY_EXTRA_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  const createMutation = useCreateExtra();
  const updateMutation = useUpdateExtra();

  useEffect(() => {
    setForm(editingExtra ? extraToForm(editingExtra) : EMPTY_EXTRA_FORM);
    setFormError(null);
  }, [editingExtra]);

  const isSaving = createMutation.isPending || updateMutation.isPending;

  async function handleSave() {
    setFormError(null);

    if (!form.name.trim()) {
      setFormError("Name is required.");
      return;
    }
    const price = parseMoneyToMinorUnits(form.price);
    if (price === null) {
      setFormError("Price must be a valid non-negative number.");
      return;
    }

    try {
      if (editingExtra) {
        await updateMutation.mutateAsync({
          id: editingExtra.id,
          payload: {
            name: form.name.trim(),
              price,
              deutsch_extra_name: form.deutschName.trim() || null,
            is_active: form.isActive,
          },
        });
      } else {
        await createMutation.mutateAsync({
          service_id: serviceId,
          name: form.name.trim(),
            price,
            deutsch_extra_name: form.deutschName.trim() || null,
        });
      }
      onDoneEditing();
      setForm(EMPTY_EXTRA_FORM);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Failed to save extra.",
      );
    }
  }

  return (
    <div className="rounded-xl bg-surface border border-border p-5">
      <h3 className="mb-4 font-semibold text-text-primary">
        {editingExtra ? "Edit Extra" : "Add Extra"}
      </h3>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            Extra Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full rounded-lg border border-brand-blue px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
            German Name
          </label>
          <input
            type="text"
            value={form.deutschName}
            onChange={(e) => setForm((f) => ({ ...f, deutschName: e.target.value }))}
            className="w-full rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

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
              value={form.price}
              onChange={(e) =>
                setForm((f) => ({ ...f, price: e.target.value }))
              }
              className="w-full rounded-lg border border-border bg-surface px-7 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            />
          </div>
        </div>

        {editingExtra && (
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Status
            </label>
            <select
              value={form.isActive ? "Active" : "Inactive"}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  isActive: e.target.value === "Active",
                }))
              }
              className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        )}

        {formError && <p className="text-sm text-danger">{formError}</p>}

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-blue py-2.5 text-sm font-semibold text-white hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving && <Loader2 size={15} className="animate-spin" />}
            {editingExtra ? "Save Changes" : "Add Extra"}
          </button>
          {editingExtra && (
            <button
              type="button"
              onClick={onDoneEditing}
              className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-text-secondary hover:bg-surface-muted"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- Main page ----------------

export function ServicesPage() {
  const {
    data: servicesData,
    isLoading: servicesLoading,
    isError: servicesError,
  } = useServices({ limit: 100 });

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null,
  );
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingExtra, setEditingExtra] = useState<Extra | null>(null);

  const deleteServiceMutation = useDeleteService();
  const deleteExtraMutation = useDeleteExtra();

  const services = servicesData?.items ?? [];

  useEffect(() => {
    if (!selectedServiceId && services.length > 0) {
      setSelectedServiceId(services[0].id);
    }
  }, [services, selectedServiceId]);

  const {
    data: extrasData,
    isLoading: extrasLoading,
    isError: extrasError,
  } = useExtras(
    selectedServiceId
      ? { serviceId: selectedServiceId, limit: 100 }
      : { limit: 0 },
  );
  const extras = selectedServiceId ? extrasData?.items ?? [] : [];

  const selectedService = services.find((s) => s.id === selectedServiceId);

  async function handleDeleteService(service: Service) {
    if (
      !window.confirm(
        `Delete "${service.name}"? This cannot be undone. Cleaners/bookings referencing it will be flagged.`,
      )
    ) {
      return;
    }
    const result = await deleteServiceMutation.mutateAsync({ id: service.id });
    if (result.warnings?.length) {
      window.alert(result.warnings.join("\n"));
    }
    if (selectedServiceId === service.id) {
      setSelectedServiceId(null);
    }
  }

  async function handleDeleteExtra(extra: Extra) {
    if (!window.confirm(`Delete "${extra.name}"?`)) return;
    const result = await deleteExtraMutation.mutateAsync({ id: extra.id });
    if (result.warnings?.length) {
      window.alert(result.warnings.join("\n"));
    }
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
        <span className="font-semibold text-text-primary">
          Services &amp; Extras
        </span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-text-primary">
          Services Management
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          {servicesLoading
            ? "Loading services…"
            : `${services.length} services`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">
        {/* Left column: services list + extras list for selected service */}
        <div className="space-y-5">
          <div className="rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between border-b border-border p-5 pb-4">
              <h3 className="font-semibold text-text-primary">
                All Services
              </h3>
              <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-secondary">
                {services.length} total
              </span>
            </div>

            {servicesLoading && (
              <div className="p-5 text-sm text-text-secondary">
                Loading…
              </div>
            )}
            {servicesError && (
              <div className="p-5 text-sm text-danger">
                Failed to load services.
              </div>
            )}
            {!servicesLoading && !servicesError && services.length === 0 && (
              <div className="p-5 text-sm text-text-secondary">
                No services yet. Create one on the right.
              </div>
            )}

            {!servicesLoading && !servicesError && services.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                      <th className="px-5 py-2 font-semibold">Name</th>
                      <th className="px-5 py-2 font-semibold">German Name</th>
                      <th className="px-5 py-2 font-semibold">Base Price</th>
                      <th className="px-5 py-2 font-semibold">Category</th>
                      <th className="px-5 py-2 font-semibold">Extras</th>
                      <th className="px-5 py-2 font-semibold">Status</th>
                      <th className="px-5 py-2 font-semibold" />
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((s) => (
                      <tr
                        key={s.id}
                        onClick={() => setSelectedServiceId(s.id)}
                        className={clsx(
                          "cursor-pointer border-t border-border transition-colors",
                          s.id === selectedServiceId
                            ? "bg-sky-50"
                            : "hover:bg-surface-muted",
                        )}
                      >
                        <td className="px-5 py-3 font-medium text-text-primary">
                          {s.name}
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {s.deutsch_service_name ?? "—"}
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {formatMoney(s.base_price)}
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {s.category ?? "—"}
                        </td>
                        <td className="px-5 py-3 text-text-secondary">
                          {s.extras_count}
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className={clsx(
                              "rounded-full px-2 py-0.5 text-xs font-medium",
                              s.is_active
                                ? "bg-emerald-50 text-success"
                                : "bg-surface-muted text-text-muted",
                            )}
                          >
                            {s.is_active ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingService(s);
                              }}
                              className="rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteService(s);
                              }}
                              className="rounded-lg border border-border p-1.5 text-danger hover:bg-red-50"
                              aria-label={`Delete ${s.name}`}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between border-b border-border p-5 pb-4">
              <h3 className="font-semibold text-text-primary">
                Extras {selectedService ? `— ${selectedService.name}` : ""}
              </h3>
              {selectedService && (
                <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-secondary">
                  {extras.length} total
                </span>
              )}
            </div>

            {!selectedService && (
              <div className="p-5 text-sm text-text-secondary">
                Select a service above to manage its extras.
              </div>
            )}

            {selectedService && extrasLoading && (
              <div className="p-5 text-sm text-text-secondary">Loading…</div>
            )}
            {selectedService && extrasError && (
              <div className="p-5 text-sm text-danger">
                Failed to load extras.
              </div>
            )}
            {selectedService &&
              !extrasLoading &&
              !extrasError &&
              extras.length === 0 && (
                <div className="p-5 text-sm text-text-secondary">
                  No extras for this service yet.
                </div>
              )}

            {selectedService &&
              !extrasLoading &&
              !extrasError &&
              extras.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-[11px] uppercase tracking-wide text-text-muted">
                          <th className="px-5 py-2 font-semibold">
                            Extra Name
                          </th>
                          <th className="px-5 py-2 font-semibold">German Name</th>
                        <th className="px-5 py-2 font-semibold">Price</th>
                        <th className="px-5 py-2 font-semibold">Status</th>
                        <th className="px-5 py-2 font-semibold" />
                      </tr>
                    </thead>
                    <tbody>
                      {extras.map((e) => (
                        <tr
                          key={e.id}
                          className="border-t border-border hover:bg-surface-muted"
                        >
                          <td className="px-5 py-3 font-medium text-text-primary">
                            {e.name}
                          </td>
                          <td className="px-5 py-3 text-text-secondary">
                            {e.deutsch_extra_name ?? "—"}
                          </td>
                          <td className="px-5 py-3 text-text-secondary">
                            +{formatMoney(e.price)}
                          </td>
                          <td className="px-5 py-3">
                            <span
                              className={clsx(
                                "rounded-full px-2 py-0.5 text-xs font-medium",
                                e.is_active
                                  ? "bg-emerald-50 text-success"
                                  : "bg-surface-muted text-text-muted",
                              )}
                            >
                              {e.is_active ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingExtra(e)}
                                className="rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-text-secondary hover:bg-surface-muted"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteExtra(e)}
                                className="rounded-lg border border-border p-1.5 text-danger hover:bg-red-50"
                                aria-label={`Delete ${e.name}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
          </div>
        </div>

        {/* Right column: forms */}
        <div className="space-y-5">
          <ServiceFormPanel
            editingService={editingService}
            onDoneEditing={() => setEditingService(null)}
          />

          {selectedService && (
            <ExtraFormPanel
              serviceId={selectedService.id}
              editingExtra={editingExtra}
              onDoneEditing={() => setEditingExtra(null)}
            />
          )}

          {!selectedService && (
            <div className="rounded-xl border border-dashed border-border p-5 text-center text-sm text-text-secondary">
              <Plus size={18} className="mx-auto mb-2 text-text-muted" />
              Select or create a service to add extras.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}