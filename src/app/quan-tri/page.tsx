"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  ArrowsClockwise,
  Cardholder,
  Certificate,
  Check,
  CheckCircle,
  ChatCircleDots,
  Eye,
  FloppyDisk,
  Gear,
  House,
  HouseLine,
  MagnifyingGlass,
  Package,
  PencilSimple,
  PhoneCall,
  Plus,
  ShieldCheck,
  SignOut,
  Star,
  Trash,
  Trophy,
  Truck,
  UploadSimple,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import { useCatalog, CatalogProvider } from "@/components/catalog-provider";
import { ProductVisual } from "@/components/product-visual";
import { categories, type Product } from "@/lib/catalog";
import type {
  SiteSettings,
  HeroSettings,
  AwardItem,
  ComboPackage,
  CustomerInquiry,
  SiteContentData,
} from "@/lib/content-types";

type AdminTab = "overview" | "settings" | "hero" | "products" | "combos" | "awards" | "inquiries";

const emptyProduct = (): Product => ({
  id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  slug: "",
  sku: "",
  name: "",
  shortDescription: "",
  category: categories[0].slug,
  categoryLabel: categories[0].name,
  priceLabel: "Liên hệ báo giá",
  availability: "Sẵn hàng",
  isBestSeller: false,
  imagePosition: "center",
  image: "",
  attributes: {},
});

const emptyCombo = (): ComboPackage => ({
  id: `cb-${Date.now()}`,
  title: "",
  targetAudience: "",
  priceEstimate: "",
  priceRaw: 0,
  description: "",
  image: "",
  items: [],
  isPopular: false,
});

function AdminPageInner() {
  const { products, refresh: refreshCatalog, saveProduct, deleteProduct } = useCatalog();

  // Auth State
  const [auth, setAuth] = useState<"loading" | "yes" | "no">("loading");
  const [configured, setConfigured] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Navigation State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  // Content Store State
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);
  const [heroForm, setHeroForm] = useState<HeroSettings | null>(null);
  const [awardsList, setAwardsList] = useState<AwardItem[]>([]);
  const [combosList, setCombosList] = useState<ComboPackage[]>([]);
  const [inquiriesList, setInquiriesList] = useState<CustomerInquiry[]>([]);

  // Product Editing State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const productDialogRef = useRef<HTMLDivElement>(null);
  const productTriggerRef = useRef<HTMLElement | null>(null);
  const [attributesText, setAttributesText] = useState("");
  const [productQuery, setProductQuery] = useState("");
  const [productCatFilter, setProductCatFilter] = useState("all");

  // Combo Editing State
  const [editingCombo, setEditingCombo] = useState<ComboPackage | null>(null);
  const comboDialogRef = useRef<HTMLDivElement>(null);
  const comboTriggerRef = useRef<HTMLElement | null>(null);
  const [comboItemsText, setComboItemsText] = useState("");

  // UI status
  const [busy, setBusy] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const productEditorOpen = editingProduct !== null;
  const comboEditorOpen = editingCombo !== null;

  const showToast = (text: string, type: "success" | "error" = "success") => {
    setToastMessage({ type, text });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Check Session
  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((data) => {
        setAuth(data.authenticated ? "yes" : "no");
        setConfigured(data.configured);
      });
  }, []);

  useEffect(() => {
    if (auth !== "yes") return;
    void fetch("/api/admin/settings")
      .then((res) => (res.ok ? res.json() as Promise<SiteContentData> : null))
      .then((data) => {
        if (!data) return;
        setSettingsForm(data.settings);
        setHeroForm(data.hero);
        setAwardsList(data.awards || []);
        setCombosList(data.combos || []);
        setInquiriesList(data.inquiries || []);
      })
      .catch((error) => console.error("Error fetching site settings:", error));
  }, [auth]);

  useEffect(() => {
    if (!productEditorOpen || !productDialogRef.current) return;
    const dialog = productDialogRef.current;
    const previousFocus = productTriggerRef.current;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setEditingProduct(null);
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    focusable[0]?.focus();
    dialog.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [productEditorOpen]);

  useEffect(() => {
    if (!comboEditorOpen || !comboDialogRef.current) return;
    const dialog = comboDialogRef.current;
    const previousFocus = comboTriggerRef.current;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setEditingCombo(null);
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    focusable[0]?.focus();
    dialog.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [comboEditorOpen]);

  // Login handler
  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok) {
        setAuth("yes");
      } else {
        setAuthError(data.error || "Mật khẩu không chính xác");
      }
    } catch {
      setAuthError("Lỗi kết nối máy chủ");
    } finally {
      setBusy(false);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuth("no");
    setPassword("");
  };

  // Generic Media Upload Helper
  const handleFileUpload = async (file: File): Promise<string | null> => {
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        showToast("Tải ảnh lên thành công!");
        return data.url;
      } else {
        showToast(data.error || "Tải ảnh thất bại", "error");
        return null;
      }
    } catch {
      showToast("Lỗi khi tải file lên", "error");
      return null;
    } finally {
      setBusy(false);
    }
  };

  // Save Settings Form
  const saveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!settingsForm) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: settingsForm }),
      });
      if (res.ok) {
        showToast("Đã lưu thông tin liên hệ & thương hiệu thành công!");
      } else {
        showToast("Không thể lưu cài đặt", "error");
      }
    } catch {
      showToast("Lỗi lưu cài đặt", "error");
    } finally {
      setBusy(false);
    }
  };

  // Save Hero Form
  const saveHero = async (e: FormEvent) => {
    e.preventDefault();
    if (!heroForm) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hero: heroForm }),
      });
      if (res.ok) {
        showToast("Đã lưu nội dung Banner Trang chủ thành công!");
      } else {
        showToast("Không thể lưu Banner", "error");
      }
    } catch {
      showToast("Lỗi lưu Banner", "error");
    } finally {
      setBusy(false);
    }
  };

  // Save Awards
  const saveAwards = async () => {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ awards: awardsList }),
      });
      if (res.ok) {
        showToast("Đã lưu danh sách giải thưởng & bằng khen!");
      } else {
        showToast("Không thể lưu giải thưởng", "error");
      }
    } catch {
      showToast("Lỗi lưu giải thưởng", "error");
    } finally {
      setBusy(false);
    }
  };

  // Save Combos
  const saveCombos = async (updatedList?: ComboPackage[]) => {
    const listToSave = updatedList || combosList;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ combos: listToSave }),
      });
      if (res.ok) {
        showToast("Đã lưu danh sách gói combo thành công!");
      } else {
        showToast("Không thể lưu gói combo", "error");
      }
    } catch {
      showToast("Lỗi lưu gói combo", "error");
    } finally {
      setBusy(false);
    }
  };

  // Product CRUD
  const startEditProduct = (product?: Product) => {
    productTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const next = product ? structuredClone(product) : emptyProduct();
    setEditingProduct(next);
    setAttributesText(
      Object.entries(next.attributes || {})
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n")
    );
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setBusy(true);
    try {
      const attributes = Object.fromEntries(
        attributesText
          .split("\n")
          .map((line) => line.split(":"))
          .filter((parts) => parts.length >= 2)
          .map(([k, ...v]) => [k.trim(), v.join(":").trim()])
      );
      await saveProduct({ ...editingProduct, attributes });
      setEditingProduct(null);
      showToast("Đã lưu sản phẩm thành công!");
      await refreshCatalog();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Lỗi lưu sản phẩm", "error");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.name}" không?`)) return;
    try {
      await deleteProduct(product.id);
      showToast("Đã xóa sản phẩm.");
      await refreshCatalog();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Lỗi khi xóa", "error");
    }
  };

  // Combo CRUD
  const startEditCombo = (combo?: ComboPackage) => {
    comboTriggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const next = combo ? structuredClone(combo) : emptyCombo();
    setEditingCombo(next);
    setComboItemsText(next.items.join("\n"));
  };

  const handleSaveCombo = (e: FormEvent) => {
    e.preventDefault();
    if (!editingCombo) return;
    const items = comboItemsText
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
    const updatedCombo = { ...editingCombo, items };
    const index = combosList.findIndex((c) => c.id === updatedCombo.id);
    let newList: ComboPackage[];
    if (index >= 0) {
      newList = [...combosList];
      newList[index] = updatedCombo;
    } else {
      newList = [updatedCombo, ...combosList];
    }
    setCombosList(newList);
    setEditingCombo(null);
    saveCombos(newList);
  };

  const handleDeleteCombo = (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa gói combo này không?")) return;
    const newList = combosList.filter((c) => c.id !== id);
    setCombosList(newList);
    saveCombos(newList);
  };

  // Inquiry Status Change
  const updateInquiryStatus = async (id: string, status: "new" | "contacted" | "completed") => {
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setInquiriesList((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
        showToast("Đã cập nhật trạng thái yêu cầu!");
      }
    } catch {
      showToast("Lỗi cập nhật trạng thái", "error");
    }
  };

  const deleteInquiry = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa yêu cầu này?")) return;
    try {
      const res = await fetch(`/api/admin/inquiries?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setInquiriesList((prev) => prev.filter((item) => item.id !== id));
        showToast("Đã xóa yêu cầu.");
      }
    } catch {
      showToast("Lỗi khi xóa yêu cầu", "error");
    }
  };

  // Product Filter
  const filteredProducts = products.filter((p) => {
    const matchesSearch = `${p.name} ${p.sku}`.toLowerCase().includes(productQuery.toLowerCase());
    const matchesCat = productCatFilter === "all" || p.category === productCatFilter;
    return matchesSearch && matchesCat;
  });

  // Login Screen
  if (auth === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-[15px] font-extrabold text-[var(--ink)]">
          <ArrowsClockwise size={24} className="animate-spin text-[var(--brand)]" />
          <span>Đang kiểm tra quyền quản trị...</span>
        </div>
      </div>
    );
  }

  if (auth === "no") {
    return (
      <div className="flex min-h-[85vh] items-center justify-center bg-[var(--surface-muted)] px-4 py-12">
        <div className="w-full max-w-md rounded-[var(--radius)] border border-[var(--line)] bg-white p-8 shadow-md sm:p-10">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-auto items-center justify-center">
              <Image
                src="/images/hailan-brand-logo.png"
                alt="Logo Hải Lan"
                width={70}
                height={37}
                className="h-12 w-auto object-contain"
              />
            </div>
            <h1 className="mt-4 text-2xl font-black tracking-tight text-[var(--ink)]">
              Đăng nhập Quản Trị
            </h1>
            <p className="mt-2 text-[13px] text-[var(--ink-muted)]">
              Hệ thống quản trị nội dung Tổng Kho Điện Máy Hải Lan
            </p>
          </div>

          {!configured && (
            <div className="mt-5 rounded-[var(--radius)] border border-amber-200 bg-amber-50 p-3 text-[12px] text-amber-900">
              <div className="flex items-center gap-1.5 font-bold">
                <WarningCircle size={16} />
                <span>Chưa cài đặt mật khẩu</span>
              </div>
              <p className="mt-1">
                Vui lòng cấu hình biến môi trường <code>ADMIN_PASSWORD</code>.
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--ink)]">
                Mật khẩu quản trị
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu..."
                className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-4 py-2.5 text-[14px] text-[var(--ink)] transition-colors focus:border-[var(--brand)] focus:outline-hidden"
                autoFocus
              />
            </div>

            {authError && (
              <p className="rounded-md bg-red-50 p-2.5 text-[12.5px] font-bold text-red-600">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={busy || !configured}
              className="inline-flex w-full min-h-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--brand)] font-extrabold text-white transition-opacity hover:opacity-95 disabled:opacity-50"
            >
              {busy ? "Đang xác thực..." : "Đăng nhập CMS"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-white shadow-2xs">
        <div className="shell flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/hailan-brand-logo.png"
              alt="Logo Hải Lan"
              width={50}
              height={26}
              className="h-8 w-auto object-contain"
            />
            <div className="flex items-baseline gap-2">
              <strong className="text-[17px] font-black text-[#d81822]">HẢI LAN</strong>
              <span className="hidden rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--brand)] sm:inline-block">
                Trung tâm Quản trị CMS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-1.5 text-[13px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <Eye size={16} />
              <span className="hidden sm:inline">Xem website</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-sm)] bg-slate-100 px-3 py-1.5 text-[13px] font-bold text-[var(--ink)] hover:bg-[var(--danger-soft)] hover:text-[var(--danger)]"
            >
              <SignOut size={16} />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role={toastMessage.type === "error" ? "alert" : "status"}
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-[var(--radius)] border px-4 py-3 shadow-lg transition-all ${
            toastMessage.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {toastMessage.type === "success" ? (
            <CheckCircle size={20} weight="fill" className="text-emerald-600" />
          ) : (
            <WarningCircle size={20} weight="fill" className="text-red-600" />
          )}
          <span className="text-[13.5px] font-bold">{toastMessage.text}</span>
        </div>
      )}

      {/* Main Admin Layout */}
      <div className="shell py-8">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Sidebar Navigation */}
          <aside className="h-fit rounded-[var(--radius)] border border-[var(--line)] bg-white p-3 shadow-2xs">
            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab("overview")}
                aria-pressed={activeTab === "overview"}
                className={`flex min-h-11 w-full items-center gap-3 rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-colors ${
                  activeTab === "overview"
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--ink)] hover:bg-slate-50"
                }`}
              >
                <AppWindow size={19} weight={activeTab === "overview" ? "fill" : "regular"} />
                <span>Tổng quan</span>
              </button>

              <button
                onClick={() => setActiveTab("settings")}
                aria-pressed={activeTab === "settings"}
                className={`flex min-h-11 w-full items-center gap-3 rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-colors ${
                  activeTab === "settings"
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--ink)] hover:bg-slate-50"
                }`}
              >
                <Gear size={19} weight={activeTab === "settings" ? "fill" : "regular"} />
                <span>Thông tin & Kênh liên hệ</span>
              </button>

              <button
                onClick={() => setActiveTab("hero")}
                aria-pressed={activeTab === "hero"}
                className={`flex min-h-11 w-full items-center gap-3 rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-colors ${
                  activeTab === "hero"
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--ink)] hover:bg-slate-50"
                }`}
              >
                <House size={19} weight={activeTab === "hero" ? "fill" : "regular"} />
                <span>Trang chủ & Banner</span>
              </button>

              <button
                onClick={() => setActiveTab("products")}
                aria-pressed={activeTab === "products"}
                className={`flex min-h-11 w-full items-center justify-between rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-colors ${
                  activeTab === "products"
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--ink)] hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Package size={19} weight={activeTab === "products" ? "fill" : "regular"} />
                  <span>Sản phẩm & Giá</span>
                </div>
                <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-black text-slate-700">
                  {products.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab("combos")}
                aria-pressed={activeTab === "combos"}
                className={`flex min-h-11 w-full items-center justify-between rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-colors ${
                  activeTab === "combos"
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--ink)] hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Cardholder size={19} weight={activeTab === "combos" ? "fill" : "regular"} />
                  <span>Gói Combo thiết bị</span>
                </div>
                <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-black text-slate-700">
                  {combosList.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab("awards")}
                aria-pressed={activeTab === "awards"}
                className={`flex min-h-11 w-full items-center justify-between rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-colors ${
                  activeTab === "awards"
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--ink)] hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Trophy size={19} weight={activeTab === "awards" ? "fill" : "regular"} />
                  <span>Bằng khen & Giải thưởng</span>
                </div>
                <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-black text-slate-700">
                  {awardsList.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab("inquiries")}
                aria-pressed={activeTab === "inquiries"}
                className={`flex min-h-11 w-full items-center justify-between rounded-[var(--radius-sm)] px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-colors ${
                  activeTab === "inquiries"
                    ? "bg-[var(--brand)] text-white"
                    : "text-[var(--ink)] hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <ChatCircleDots size={19} weight={activeTab === "inquiries" ? "fill" : "regular"} />
                  <span>Khách hàng gửi yêu cầu</span>
                </div>
                {inquiriesList.filter((i) => i.status === "new").length > 0 && (
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-[11px] font-black text-white">
                    {inquiriesList.filter((i) => i.status === "new").length} mới
                  </span>
                )}
              </button>
            </nav>
          </aside>

          {/* Content Area */}
          <main className="space-y-6">
            {/* 1. OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black text-[var(--ink)]">Bảng điều khiển</h2>
                  <p className="text-[14px] text-[var(--ink-muted)]">
                    Tổng quan dữ liệu và hoạt động website Điện Máy Hải Lan.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[var(--ink-muted)]">Sản phẩm</span>
                      <div className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] bg-blue-50 text-[var(--brand)]">
                        <Package size={20} weight="fill" />
                      </div>
                    </div>
                    <div className="mt-3 text-3xl font-black text-[var(--ink)]">{products.length}</div>
                    <p className="mt-1 text-[12px] text-[var(--ink-muted)]">Thiết bị đang trưng bày</p>
                  </div>

                  <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[var(--ink-muted)]">Gói Combo</span>
                      <div className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] bg-amber-50 text-amber-600">
                        <Cardholder size={20} weight="fill" />
                      </div>
                    </div>
                    <div className="mt-3 text-3xl font-black text-[var(--ink)]">{combosList.length}</div>
                    <p className="mt-1 text-[12px] text-[var(--ink-muted)]">Gói giải pháp trọn gói</p>
                  </div>

                  <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[var(--ink-muted)]">Khung chứng nhận</span>
                      <div className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] bg-emerald-50 text-emerald-600">
                        <Trophy size={20} weight="fill" />
                      </div>
                    </div>
                    <div className="mt-3 text-3xl font-black text-[var(--ink)]">{awardsList.length}</div>
                    <p className="mt-1 text-[12px] text-[var(--ink-muted)]">Giải thưởng & đối tác hãng</p>
                  </div>

                  <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[var(--ink-muted)]">Yêu cầu báo giá</span>
                      <div className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] bg-rose-50 text-rose-600">
                        <ChatCircleDots size={20} weight="fill" />
                      </div>
                    </div>
                    <div className="mt-3 text-3xl font-black text-[var(--ink)]">{inquiriesList.length}</div>
                    <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
                      {inquiriesList.filter((i) => i.status === "new").length} yêu cầu mới chưa xử lý
                    </p>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-6 shadow-2xs">
                  <h3 className="text-[17px] font-extrabold text-[var(--ink)]">Tác vụ nhanh</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <button
                      onClick={() => {
                        setActiveTab("products");
                        startEditProduct();
                      }}
                      className="flex min-h-16 items-center gap-3 rounded-[var(--radius)] border border-[var(--line)] p-4 text-left transition-all hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]/20"
                    >
                      <Plus size={22} className="text-[var(--brand)]" />
                      <div>
                        <div className="text-[13.5px] font-bold text-[var(--ink)]">Thêm sản phẩm mới</div>
                        <div className="text-[11.5px] text-[var(--ink-muted)]">Cập nhật giá, model, ảnh</div>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab("settings")}
                      className="flex min-h-16 items-center gap-3 rounded-[var(--radius)] border border-[var(--line)] p-4 text-left transition-all hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]/20"
                    >
                      <Gear size={22} className="text-[var(--brand)]" />
                      <div>
                        <div className="text-[13.5px] font-bold text-[var(--ink)]">Đổi số Hotline / Zalo</div>
                        <div className="text-[11.5px] text-[var(--ink-muted)]">Cập nhật tức thì toàn web</div>
                      </div>
                    </button>

                    <button
                      onClick={() => setActiveTab("awards")}
                      className="flex min-h-16 items-center gap-3 rounded-[var(--radius)] border border-[var(--line)] p-4 text-left transition-all hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]/20"
                    >
                      <UploadSimple size={22} className="text-[var(--brand)]" />
                      <div>
                        <div className="text-[13.5px] font-bold text-[var(--ink)]">Upload ảnh bằng khen</div>
                        <div className="text-[11.5px] text-[var(--ink-muted)]">Cập nhật 6 chứng nhận hãng</div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. SETTINGS TAB */}
            {activeTab === "settings" && settingsForm && (
              <form onSubmit={saveSettings} className="space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[var(--ink)]">Thông tin & Kênh liên hệ</h2>
                    <p className="text-[14px] text-[var(--ink-muted)]">
                      Thông tin tại đây được cập nhật đồng bộ lên Header, Footer, Widget liên hệ và trang Liên hệ.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[14px] font-bold text-white shadow-2xs hover:bg-[var(--brand-hover)]"
                  >
                    <FloppyDisk size={18} />
                    <span>Lưu thay đổi</span>
                  </button>
                </div>

                <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-6 shadow-2xs space-y-5">
                  <h3 className="text-[16px] font-black text-[var(--ink)]">Thương hiệu & Hotline</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="settings-brand" className="block text-[12.5px] font-bold text-[var(--ink)]">Tên thương hiệu</label>
                      <input
                        id="settings-brand"
                        type="text"
                        value={settingsForm.brandName}
                        onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })}
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="settings-hotline" className="block text-[12.5px] font-bold text-[var(--ink)]">Hotline tư vấn</label>
                      <input
                        id="settings-hotline"
                        type="text"
                        value={settingsForm.hotline}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            hotline: e.target.value,
                            hotlineRaw: e.target.value.replace(/\s+/g, ""),
                            hotlineTel: `tel:${e.target.value.replace(/\s+/g, "")}`,
                          })
                        }
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="settings-email" className="block text-[12.5px] font-bold text-[var(--ink)]">Email chính thức</label>
                      <input
                        id="settings-email"
                        type="email"
                        value={settingsForm.email}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="settings-hours" className="block text-[12.5px] font-bold text-[var(--ink)]">Giờ mở cửa</label>
                      <input
                        id="settings-hours"
                        type="text"
                        value={settingsForm.workingHours}
                        onChange={(e) => setSettingsForm({ ...settingsForm, workingHours: e.target.value })}
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="settings-address" className="block text-[12.5px] font-bold text-[var(--ink)]">Địa chỉ Showroom & Kho</label>
                    <input
                      id="settings-address"
                      type="text"
                      value={settingsForm.address}
                      onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                    />
                  </div>
                </div>

                <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-6 shadow-2xs space-y-5">
                  <h3 className="text-[16px] font-black text-[var(--ink)]">Mạng xã hội & Bản đồ</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="settings-zalo" className="block text-[12.5px] font-bold text-[var(--ink)]">Link Zalo Chat</label>
                      <input
                        id="settings-zalo"
                        type="url"
                        value={settingsForm.zaloUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, zaloUrl: e.target.value })}
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="settings-facebook" className="block text-[12.5px] font-bold text-[var(--ink)]">Link Facebook Fanpage</label>
                      <input
                        id="settings-facebook"
                        type="url"
                        value={settingsForm.facebookUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, facebookUrl: e.target.value })}
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="settings-tiktok" className="block text-[12.5px] font-bold text-[var(--ink)]">Link TikTok</label>
                      <input
                        id="settings-tiktok"
                        type="url"
                        value={settingsForm.tiktokUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, tiktokUrl: e.target.value })}
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                    <div>
                      <label htmlFor="settings-maps" className="block text-[12.5px] font-bold text-[var(--ink)]">Link Google Maps</label>
                      <input
                        id="settings-maps"
                        type="url"
                        value={settingsForm.mapsUrl}
                        onChange={(e) => setSettingsForm({ ...settingsForm, mapsUrl: e.target.value })}
                        className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                      />
                    </div>
                  </div>
                </div>
              </form>
            )}

            {/* 3. HERO TAB */}
            {activeTab === "hero" && heroForm && (
              <form onSubmit={saveHero} className="space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[var(--ink)]">Trang chủ & Banner Đầu Trang</h2>
                    <p className="text-[14px] text-[var(--ink-muted)]">
                      Tùy chỉnh tiêu đề và hình ảnh xuất hiện ở vị trí nổi bật nhất trên trang chủ.
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[14px] font-bold text-white shadow-2xs hover:bg-[var(--brand-hover)]"
                  >
                    <FloppyDisk size={18} />
                    <span>Lưu Banner</span>
                  </button>
                </div>

                <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-6 shadow-2xs space-y-5">
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-7">
                      <div>
                        <label htmlFor="hero-badge" className="block text-[12.5px] font-bold text-[var(--ink)]">Thẻ nhãn nhỏ trên tiêu đề</label>
                        <input
                          id="hero-badge"
                          type="text"
                          value={heroForm.badge}
                          onChange={(e) => setHeroForm({ ...heroForm, badge: e.target.value })}
                          className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                        />
                      </div>

                      <div>
                        <label htmlFor="hero-title" className="block text-[12.5px] font-bold text-[var(--ink)]">Tiêu đề chính Banner</label>
                        <input
                          id="hero-title"
                          type="text"
                          value={heroForm.title}
                          onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                          className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px] font-bold"
                        />
                      </div>

                      <div>
                        <label htmlFor="hero-description" className="block text-[12.5px] font-bold text-[var(--ink)]">Mô tả ngắn</label>
                        <textarea
                          id="hero-description"
                          rows={3}
                          value={heroForm.description}
                          onChange={(e) => setHeroForm({ ...heroForm, description: e.target.value })}
                          className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="hero-primary-cta" className="block text-[12.5px] font-bold text-[var(--ink)]">Nút chính</label>
                          <input
                            id="hero-primary-cta"
                            type="text"
                            value={heroForm.primaryCtaText}
                            onChange={(e) => setHeroForm({ ...heroForm, primaryCtaText: e.target.value })}
                            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                          />
                        </div>
                        <div>
                          <label htmlFor="hero-secondary-cta" className="block text-[12.5px] font-bold text-[var(--ink)]">Nút phụ</label>
                          <input
                            id="hero-secondary-cta"
                            type="text"
                            value={heroForm.secondaryCtaText}
                            onChange={(e) => setHeroForm({ ...heroForm, secondaryCtaText: e.target.value })}
                            className="mt-1.5 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3.5 py-2 text-[14px]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 lg:col-span-5">
                      <label className="block text-[12.5px] font-bold text-[var(--ink)]">Hình ảnh Banner đầu trang</label>
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--line)] bg-slate-100">
                        {heroForm.bannerImage ? (
                          <Image
                            src={heroForm.bannerImage}
                            alt="Preview Banner"
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-slate-400">
                            Chưa có ảnh
                          </div>
                        )}
                      </div>

                      <label className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] bg-white text-[13.5px] font-bold text-[var(--ink)] shadow-2xs hover:border-[var(--brand)] hover:text-[var(--brand)]">
                        <UploadSimple size={18} />
                        <span>Tải ảnh mới từ máy tính</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await handleFileUpload(file);
                              if (url) setHeroForm({ ...heroForm, bannerImage: url });
                            }
                          }}
                          hidden
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </form>
            )}

            {/* 4. PRODUCTS TAB */}
            {activeTab === "products" && (
              <div className="space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[var(--ink)]">Quản lý Sản phẩm</h2>
                    <p className="text-[14px] text-[var(--ink-muted)]">
                      Tổng số: {products.length} model thiết bị trong danh mục.
                    </p>
                  </div>
                  <button
                    onClick={() => startEditProduct()}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[14px] font-bold text-white shadow-2xs hover:bg-[var(--brand-hover)]"
                  >
                    <Plus size={18} weight="bold" />
                    <span>Thêm sản phẩm</span>
                  </button>
                </div>

                {/* Filter & Search Toolbar */}
                <div className="flex flex-wrap items-center gap-3 rounded-[var(--radius)] border border-[var(--line)] bg-white p-4 shadow-2xs">
                  <div className="relative min-w-[240px] flex-1">
                    <MagnifyingGlass size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={productQuery}
                      onChange={(e) => setProductQuery(e.target.value)}
                      placeholder="Tìm theo tên model hoặc SKU..."
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--line)] py-2 pl-10 pr-3.5 text-[13.5px] focus:border-[var(--brand)] focus:outline-hidden"
                    />
                  </div>

                  <select
                    value={productCatFilter}
                    onChange={(e) => setProductCatFilter(e.target.value)}
                    className="rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px]"
                  >
                    <option value="all">Tất cả danh mục ({products.length})</option>
                    {categories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Products Table */}
                <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-white shadow-2xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13.5px]">
                      <thead className="border-b border-[var(--line)] bg-slate-50 text-[12px] font-bold uppercase text-[var(--ink-muted)]">
                        <tr>
                          <th className="px-4 py-3">Sản phẩm</th>
                          <th className="px-4 py-3">Danh mục</th>
                          <th className="px-4 py-3">Giá hiển thị</th>
                          <th className="px-4 py-3">Tình trạng</th>
                          <th className="px-4 py-3 text-right">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--line)]">
                        {filteredProducts.map((p) => (
                          <tr key={p.id} className="hover:bg-slate-50/70">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="size-12 shrink-0 overflow-hidden rounded-lg border border-[var(--line)] bg-slate-50">
                                  <ProductVisual image={p.image} className="size-full object-cover" />
                                </div>
                                <div className="min-w-0">
                                  <strong className="block truncate font-extrabold text-[var(--ink)]">
                                    {p.name}
                                  </strong>
                                  <span className="text-[12px] text-[var(--ink-muted)]">SKU: {p.sku}</span>
                                  {p.isBestSeller && (
                                    <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.2 text-[10px] font-bold text-amber-800">
                                      <Star size={12} weight="fill" /> Bán chạy
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 font-medium text-[var(--ink-muted)]">{p.categoryLabel}</td>
                            <td className="px-4 py-3 font-extrabold text-[var(--ink)]">{p.priceLabel}</td>
                            <td className="px-4 py-3">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                                  p.availability === "Sẵn hàng"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-blue-50 text-blue-700"
                                }`}
                              >
                                {p.availability}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => startEditProduct(p)}
                                  className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-slate-700 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                                  aria-label={`Chỉnh sửa ${p.name}`}
                                >
                                  <PencilSimple size={16} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteProduct(p)}
                                  className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--ink)] hover:border-red-300 hover:bg-[var(--danger-soft)] hover:text-[var(--danger)]"
                                  aria-label={`Xóa ${p.name}`}
                                >
                                  <Trash size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Product Edit Modal with Live Preview */}
            {editingProduct && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/60 p-3 sm:p-4 backdrop-blur-2xs" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingProduct(null); }}>
                <div ref={productDialogRef} role="dialog" aria-modal="true" aria-labelledby="product-editor-title" className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
                  {/* Modal Header */}
                  <div className="flex items-center justify-between border-b border-[var(--line)] px-6 py-4">
                    <div className="flex items-center gap-3">
                      <h3 id="product-editor-title" className="text-lg font-black text-[var(--ink)] sm:text-xl">
                        {products.some((p) => p.id === editingProduct.id) ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}
                      </h3>
                      <span className="rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--brand)]">
                        Xem trước trực tiếp (Live Preview)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      aria-label="Đóng trình chỉnh sửa"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* Modal Body: 2 Columns */}
                  <div className="grid flex-1 overflow-y-auto lg:grid-cols-12">
                    {/* Left Column: Form Fields */}
                    <form onSubmit={handleSaveProduct} id="product-edit-form" className="space-y-4 p-6 lg:col-span-5 lg:border-r lg:border-[var(--line)]">
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="product-name" className="block text-[12.5px] font-bold text-[var(--ink)]">Tên sản phẩm *</label>
                          <input
                            id="product-name"
                            type="text"
                            required
                            value={editingProduct.name}
                            onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                            className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px] focus:border-[var(--brand)] focus:outline-hidden"
                          />
                        </div>

                        <div>
                          <label htmlFor="product-sku" className="block text-[12.5px] font-bold text-[var(--ink)]">Mã SKU *</label>
                          <input
                            id="product-sku"
                            type="text"
                            required
                            value={editingProduct.sku}
                            onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                            className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px] focus:border-[var(--brand)] focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="product-category" className="block text-[12.5px] font-bold text-[var(--ink)]">Danh mục</label>
                          <select
                            id="product-category"
                            value={editingProduct.category}
                            onChange={(e) => {
                              const found = categories.find((c) => c.slug === e.target.value);
                              setEditingProduct({
                                ...editingProduct,
                                category: e.target.value,
                                categoryLabel: found?.name || e.target.value,
                              });
                            }}
                            className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px]"
                          >
                            {categories.map((c) => (
                              <option key={c.slug} value={c.slug}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="product-availability" className="block text-[12.5px] font-bold text-[var(--ink)]">Tình trạng kho</label>
                          <select
                            id="product-availability"
                            value={editingProduct.availability}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                availability: e.target.value as Product["availability"],
                              })
                            }
                            className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px]"
                          >
                            <option value="Sẵn hàng">Sẵn hàng</option>
                            <option value="Đặt trước">Đặt trước</option>
                            <option value="Liên hệ">Liên hệ</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="product-price" className="block text-[12.5px] font-bold text-[var(--ink)]">Giá hiển thị</label>
                          <input
                            id="product-price"
                            type="text"
                            value={editingProduct.priceLabel}
                            onChange={(e) => setEditingProduct({ ...editingProduct, priceLabel: e.target.value })}
                            placeholder="Ví dụ: 12.990.000đ hoặc Liên hệ báo giá"
                            className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px] focus:border-[var(--brand)] focus:outline-hidden"
                          />
                        </div>

                        <div>
                          <label htmlFor="product-slug" className="block text-[12.5px] font-bold text-[var(--ink)]">Slug URL</label>
                          <input
                            id="product-slug"
                            type="text"
                            value={editingProduct.slug}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
                              })
                            }
                            placeholder="ten-san-pham-khong-dau"
                            className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px] focus:border-[var(--brand)] focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="product-description" className="block text-[12.5px] font-bold text-[var(--ink)]">Mô tả ngắn</label>
                        <textarea
                          id="product-description"
                          rows={2}
                          value={editingProduct.shortDescription}
                          onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })}
                          className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13.5px] focus:border-[var(--brand)] focus:outline-hidden"
                        />
                      </div>

                      {/* Image Upload */}
                      <div>
                        <label className="block text-[12.5px] font-bold text-[var(--ink)]">Hình ảnh sản phẩm</label>
                        <div className="mt-1.5 flex items-center gap-3">
                          <div className="size-14 shrink-0 overflow-hidden rounded-lg border border-[var(--line)] bg-slate-50">
                            <ProductVisual image={editingProduct.image} className="size-full object-cover" />
                          </div>
                          <label className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line)] px-4 text-[13px] font-bold text-[var(--ink)] shadow-2xs hover:border-[var(--brand)]">
                            <UploadSimple size={16} />
                            <span>Tải ảnh mới</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const url = await handleFileUpload(file);
                                  if (url) setEditingProduct({ ...editingProduct, image: url });
                                }
                              }}
                              hidden
                            />
                          </label>
                          {editingProduct.image && (
                            <button
                              type="button"
                              onClick={() => setEditingProduct({ ...editingProduct, image: "" })}
                              className="text-[12px] font-bold text-red-600 hover:underline"
                            >
                              Xóa ảnh
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="product-attributes" className="block text-[12.5px] font-bold text-[var(--ink)]">
                          Thông số kỹ thuật <span className="font-normal text-slate-500">(Mỗi dòng: Tên: Giá trị)</span>
                        </label>
                        <textarea
                          id="product-attributes"
                          rows={4}
                          value={attributesText}
                          onChange={(e) => setAttributesText(e.target.value)}
                          placeholder={"Kích cỡ màn hình: 85 inch\nĐộ phân giải: 8K (7680 x 4320 px)\nCông nghệ: Quantum Matrix Pro"}
                          className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[13px] font-mono focus:border-[var(--brand)] focus:outline-hidden"
                        />
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="checkbox"
                          id="bestSellerCheck"
                          checked={editingProduct.isBestSeller}
                          onChange={(e) => setEditingProduct({ ...editingProduct, isBestSeller: e.target.checked })}
                          className="size-4 rounded accent-[var(--brand)]"
                        />
                        <label htmlFor="bestSellerCheck" className="text-[13px] font-bold text-[var(--ink)]">
                          Đánh dấu là sản phẩm bán chạy (Best Seller)
                        </label>
                      </div>
                    </form>

                    {/* Right Column: Live Product Detail Page Preview */}
                    <div className="flex flex-col justify-between overflow-y-auto bg-slate-50 p-5 lg:col-span-7 sm:p-6">
                      <div className="space-y-4">
                        {/* Header bar */}
                        <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                          <span className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide text-slate-600">
                            <Eye size={16} className="text-[var(--brand)]" />
                            <span>Giao diện Trang Chi Tiết Sản Phẩm (Live Preview)</span>
                          </span>
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10.5px] font-black text-emerald-800">
                            Khớp thời gian thực 100%
                          </span>
                        </div>

                        {/* Breadcrumbs Preview */}
                        <div className="flex items-center gap-1.5 overflow-x-auto text-[11.5px] text-slate-500">
                          <span>Trang chủ</span>
                          <span>/</span>
                          <span>Sản phẩm</span>
                          <span>/</span>
                          <span className="text-[var(--brand)] font-semibold">{editingProduct.categoryLabel || "Danh mục"}</span>
                          <span>/</span>
                          <span className="truncate font-bold text-slate-700">{editingProduct.name || "Tên sản phẩm"}</span>
                        </div>

                        {/* Main Product Showcase Box */}
                        <div className="rounded-xl border border-[var(--line)] bg-white p-4 shadow-sm sm:p-5">
                          <div className="grid gap-5 sm:grid-cols-12 sm:gap-6">
                            {/* Left: Product Image */}
                            <div className="sm:col-span-5">
                              <div className="relative aspect-square overflow-hidden rounded-lg border border-[var(--line)] bg-slate-50">
                                <ProductVisual
                                  image={editingProduct.image}
                                  alt={editingProduct.name || "Ảnh sản phẩm"}
                                  className="size-full object-cover"
                                />
                                <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded bg-white/95 px-2 py-1 text-[11px] font-bold text-[var(--ink)] shadow-2xs">
                                  <span
                                    className={`size-2 rounded-full ${
                                      editingProduct.availability === "Sẵn hàng"
                                        ? "bg-[var(--success)]"
                                        : "bg-[var(--warning)]"
                                    }`}
                                  />
                                  {editingProduct.availability}
                                </span>
                                {editingProduct.isBestSeller && (
                                  <span className="absolute right-2.5 top-2.5 rounded bg-[var(--promo)] px-2 py-1 text-[10.5px] font-extrabold text-[var(--promo-ink)] shadow-2xs">
                                    ⭐ Bán chạy
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Right: Product Meta & CTAs */}
                            <div className="flex flex-col justify-between sm:col-span-7">
                              <div>
                                <div className="flex items-center gap-2 text-[12px]">
                                  <span className="font-bold text-[var(--brand)]">{editingProduct.brand || "Chính hãng"}</span>
                                  <span className="text-slate-300">·</span>
                                  <span className="font-medium text-slate-500">Mã máy: {editingProduct.sku || "SKU-XXXX"}</span>
                                </div>

                                <h3 className="mt-1.5 text-[17px] font-extrabold leading-snug text-[var(--ink)] sm:text-[19px]">
                                  {editingProduct.name || "Tên sản phẩm chưa nhập..."}
                                </h3>

                                <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-slate-600">
                                  {editingProduct.shortDescription || "Mô tả ngắn về sản phẩm sẽ hiển thị tại đây..."}
                                </p>

                                {/* Specs Highlights */}
                                {attributesText.trim() && (
                                  <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 text-[11.5px] font-medium text-slate-700">
                                    {attributesText
                                      .split("\n")
                                      .filter((l) => l.includes(":"))
                                      .slice(0, 3)
                                      .map((line, idx) => (
                                        <li key={idx} className="flex items-center gap-1.5">
                                          <CheckCircle size={14} weight="fill" className="shrink-0 text-[var(--brand)]" />
                                          <span className="truncate">{line.trim()}</span>
                                        </li>
                                      ))}
                                  </ul>
                                )}
                              </div>

                              {/* Price & Action Buttons */}
                              <div className="mt-4 border-t border-[var(--line)] pt-3">
                                <div className="text-[18px] font-black text-[var(--price)] sm:text-[21px]">
                                  {editingProduct.priceLabel || "Liên hệ báo giá đặc biệt"}
                                </div>
                                <div className="mt-3 flex flex-wrap gap-2">
                                  <div className="inline-flex min-h-9 flex-1 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--brand)] px-3 text-[12.5px] font-bold text-white shadow-2xs">
                                    Yêu cầu báo giá
                                  </div>
                                  <div className="inline-flex min-h-9 items-center justify-center gap-1 rounded-[var(--radius-sm)] bg-[#0068ff] px-3 text-[12px] font-bold text-white">
                                    <ChatCircleDots size={15} weight="fill" />
                                    Zalo
                                  </div>
                                  <div className="inline-flex min-h-9 items-center justify-center gap-1 rounded-[var(--radius-sm)] border border-[var(--line)] bg-white px-3 text-[12px] font-bold text-slate-800">
                                    <PhoneCall size={14} weight="fill" className="text-[var(--price)]" />
                                    Hotline
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* 4 Trust Badges Mini */}
                          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-600 sm:grid-cols-4">
                            <div className="flex items-center gap-1.5">
                              <ShieldCheck size={16} weight="fill" className="shrink-0 text-[var(--brand)]" />
                              <span>Bảo hành chính hãng</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <HouseLine size={16} weight="fill" className="shrink-0 text-[var(--brand)]" />
                              <span>Hỗ trợ lắp đặt</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Truck size={16} weight="fill" className="shrink-0 text-[var(--brand)]" />
                              <span>Giao hàng tận nơi</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <ArrowsClockwise size={16} weight="bold" className="shrink-0 text-[var(--brand)]" />
                              <span>Đổi trả linh hoạt</span>
                            </div>
                          </div>
                        </div>

                        {/* Detailed Specifications Table */}
                        {attributesText.trim() ? (
                          <div className="rounded-xl border border-[var(--line)] bg-white p-4 shadow-sm">
                            <h4 className="text-[14px] font-extrabold text-[var(--ink)]">Thông số kỹ thuật đầy đủ</h4>
                            <p className="mt-0.5 text-[11.5px] text-slate-500">Khách hàng sẽ nhìn thấy bảng này ở chân trang chi tiết.</p>
                            <div className="mt-3 overflow-hidden rounded-lg border border-[var(--line)]">
                              <table className="w-full text-left text-[12px]">
                                <tbody className="divide-y divide-[var(--line)]">
                                  {Object.entries(
                                    Object.fromEntries(
                                      attributesText
                                        .split("\n")
                                        .map((line) => line.split(":"))
                                        .filter((parts) => parts.length >= 2)
                                        .map(([k, ...v]) => [k.trim(), v.join(":").trim()])
                                    )
                                  ).map(([key, val], idx) => (
                                    <tr key={key} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                                      <td className="w-1/3 py-2 px-3 font-semibold text-slate-600">{key}</td>
                                      <td className="py-2 px-3 font-bold text-[var(--ink)]">{val}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        ) : (
                          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-center text-[12px] text-slate-400">
                            Chưa nhập thông số kỹ thuật (Gõ vào ô bên trái để xem bảng thông số chi tiết)
                          </div>
                        )}
                      </div>

                      <div className="mt-4 rounded-lg bg-blue-50/80 p-3 text-[11.5px] text-blue-900">
                        💡 <strong>Trang chi tiết trực tiếp:</strong> Tất cả các thay đổi về giá, tên, ảnh và thông số kỹ thuật bên trái đều lập tức cập nhật lên bản mẫu chi tiết này.
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="flex items-center justify-end gap-3 border-t border-[var(--line)] bg-slate-50 px-6 py-3.5">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="min-h-11 rounded-[var(--radius-sm)] border border-[var(--line)] bg-white px-4 py-2 text-[13.5px] font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      form="product-edit-form"
                      disabled={busy}
                      className="min-h-11 rounded-[var(--radius-sm)] bg-[var(--brand)] px-6 py-2 text-[13.5px] font-bold text-white shadow-2xs hover:bg-[var(--brand-hover)] disabled:opacity-50"
                    >
                      {busy ? "Đang lưu..." : "Lưu sản phẩm"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 5. COMBOS TAB */}
            {activeTab === "combos" && (
              <div className="space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[var(--ink)]">Quản lý Gói Combo Thiết Bị</h2>
                    <p className="text-[14px] text-[var(--ink-muted)]">
                      Các gói combo dự toán trọn gói hiển thị tại trang /chon-combo và /combo.
                    </p>
                  </div>
                  <button
                    onClick={() => startEditCombo()}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[14px] font-bold text-white shadow-2xs hover:bg-[var(--brand-hover)]"
                  >
                    <Plus size={18} weight="bold" />
                    <span>Thêm gói combo</span>
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {combosList.map((combo) => (
                    <div
                      key={combo.id}
                      className="flex flex-col justify-between rounded-[var(--radius)] border border-[var(--line)] bg-white p-5 shadow-2xs"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[16px] font-black text-[var(--ink)]">{combo.title}</h3>
                          {combo.isPopular && (
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-black text-amber-800">
                              Phổ biến
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[12.5px] font-extrabold text-[var(--brand)]">{combo.priceEstimate}</p>
                        <p className="mt-2 text-[13px] text-[var(--ink-muted)] line-clamp-2">{combo.description}</p>

                        <div className="mt-4 border-t border-[var(--line)] pt-3">
                          <span className="block text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                            Danh sách thiết bị ({combo.items.length})
                          </span>
                          <ul className="mt-1.5 space-y-1">
                            {combo.items.slice(0, 3).map((item, idx) => (
                              <li key={idx} className="flex items-center gap-1.5 text-[12px] text-[var(--ink)]">
                                <Check size={14} className="text-emerald-600" />
                                <span className="truncate">{item}</span>
                              </li>
                            ))}
                            {combo.items.length > 3 && (
                              <li className="text-[11px] font-bold text-[var(--ink-muted)]">
                                +{combo.items.length - 3} thiết bị khác...
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-end gap-2 border-t border-[var(--line)] pt-3">
                        <button
                          type="button"
                          onClick={() => startEditCombo(combo)}
                          className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-slate-700 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                          aria-label={`Chỉnh sửa ${combo.title}`}
                        >
                          <PencilSimple size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCombo(combo.id)}
                           className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--ink)] hover:border-red-300 hover:bg-[var(--danger-soft)] hover:text-[var(--danger)]"
                          aria-label={`Xóa ${combo.title}`}
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Combo Edit Modal */}
            {editingCombo && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/55 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingCombo(null); }}>
                <div ref={comboDialogRef} role="dialog" aria-modal="true" aria-labelledby="combo-editor-title" className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[var(--radius)] bg-white p-6 shadow-[0_18px_45px_rgba(23,32,51,0.22)]">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                    <h3 id="combo-editor-title" className="text-xl font-black text-[var(--ink)]">
                      {combosList.some((c) => c.id === editingCombo.id) ? "Chỉnh sửa Combo" : "Thêm Combo mới"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingCombo(null)}
                      className="flex size-11 items-center justify-center rounded-[var(--radius-sm)] hover:bg-slate-100"
                      aria-label="Đóng trình chỉnh sửa combo"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <form onSubmit={handleSaveCombo} className="mt-5 space-y-4">
                    <div>
                      <label htmlFor="combo-title" className="block text-[12.5px] font-bold text-[var(--ink)]">Tên gói Combo *</label>
                      <input
                        id="combo-title"
                        type="text"
                        required
                        value={editingCombo.title}
                        onChange={(e) => setEditingCombo({ ...editingCombo, title: e.target.value })}
                        className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[14px]"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="combo-price" className="block text-[12.5px] font-bold text-[var(--ink)]">Mức giá ước tính</label>
                        <input
                          id="combo-price"
                          type="text"
                          required
                          value={editingCombo.priceEstimate}
                          onChange={(e) => setEditingCombo({ ...editingCombo, priceEstimate: e.target.value })}
                          placeholder="Từ 25.000.000đ - 35.000.000đ"
                          className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[14px]"
                        />
                      </div>
                      <div>
                        <label htmlFor="combo-audience" className="block text-[12.5px] font-bold text-[var(--ink)]">Đối tượng phù hợp</label>
                        <input
                          id="combo-audience"
                          type="text"
                          value={editingCombo.targetAudience}
                          onChange={(e) => setEditingCombo({ ...editingCombo, targetAudience: e.target.value })}
                          placeholder="Ví dụ: Căn hộ 2 phòng ngủ"
                          className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[14px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="combo-description" className="block text-[12.5px] font-bold text-[var(--ink)]">Mô tả gói</label>
                      <textarea
                        id="combo-description"
                        rows={3}
                        value={editingCombo.description}
                        onChange={(e) => setEditingCombo({ ...editingCombo, description: e.target.value })}
                        className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[14px]"
                      />
                    </div>

                    <div>
                      <label htmlFor="combo-items" className="block text-[12.5px] font-bold text-[var(--ink)]">
                        Danh sách thiết bị bao gồm <span className="font-normal text-slate-500">(mỗi dòng 1 món)</span>
                      </label>
                      <textarea
                        id="combo-items"
                        rows={4}
                        required
                        value={comboItemsText}
                        onChange={(e) => setComboItemsText(e.target.value)}
                        placeholder={"Smart Tivi 55 inch\nTủ lạnh Inverter 320L\nMáy giặt lồng ngang 9kg\n2 Máy lạnh 1.0 HP"}
                        className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--line)] px-3 py-2 text-[14px]"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="checkbox"
                        id="popularComboCheck"
                        checked={editingCombo.isPopular}
                        onChange={(e) => setEditingCombo({ ...editingCombo, isPopular: e.target.checked })}
                        className="size-4 rounded accent-[var(--brand)]"
                      />
                      <label htmlFor="popularComboCheck" className="text-[13.5px] font-bold text-[var(--ink)]">
                        Gắn huy hiệu phổ biến (Best Choice)
                      </label>
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-[var(--line)] pt-4">
                      <button
                        type="button"
                        onClick={() => setEditingCombo(null)}
                        className="min-h-11 rounded-[var(--radius-sm)] border border-[var(--line)] px-4 py-2 text-[13.5px] font-bold text-slate-700"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 py-2 text-[13.5px] font-bold text-white shadow-2xs hover:bg-[var(--brand-hover)]"
                      >
                        Lưu gói combo
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* 6. AWARDS TAB */}
            {activeTab === "awards" && (
              <div className="space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[var(--ink)]">Bằng Khen & Giải Thưởng Đối Tác</h2>
                    <p className="text-[14px] text-[var(--ink-muted)]">
                      Cập nhật nội dung và tải lên ảnh chụp thực tế bằng khen của 6 hãng (Samsung, Casper, Toshiba, Ferroli, Sony, v.v.).
                    </p>
                  </div>
                  <button
                    onClick={saveAwards}
                    disabled={busy}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[14px] font-bold text-white shadow-2xs hover:bg-[var(--brand-hover)]"
                  >
                    <FloppyDisk size={18} />
                    <span>Lưu Bằng Khen</span>
                  </button>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {awardsList.map((award, index) => (
                    <div
                      key={award.id}
                      className="flex flex-col justify-between rounded-[var(--radius)] border border-[var(--line)] bg-white p-5 shadow-2xs"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-black text-[var(--brand)]">Khung #{index + 1}</span>
                          <input
                            type="text"
                            value={award.year}
                            onChange={(e) => {
                              const updated = [...awardsList];
                              updated[index].year = e.target.value;
                              setAwardsList(updated);
                            }}
                            placeholder="Năm trao giải"
                            className="w-28 rounded border border-[var(--line)] px-2 py-1 text-right text-[12px] font-bold"
                          />
                        </div>

                        {/* Image Preview & Upload */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-slate-100">
                          {award.image ? (
                            <Image
                              src={award.image}
                              alt={award.title}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center p-4 text-center text-slate-400">
                              <Certificate size={36} weight="duotone" className="text-slate-300" />
                              <span className="mt-2 text-[12px] font-medium">Chưa có ảnh chụp bằng khen</span>
                            </div>
                          )}
                        </div>

                        <label className="inline-flex min-h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--line)] bg-white text-[12.5px] font-bold text-[var(--ink)] shadow-2xs hover:border-[var(--brand)]">
                          <UploadSimple size={15} />
                          <span>{award.image ? "Đổi ảnh bằng khen" : "Tải ảnh bằng khen lên"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = await handleFileUpload(file);
                                if (url) {
                                  const updated = [...awardsList];
                                  updated[index].image = url;
                                  setAwardsList(updated);
                                }
                              }
                            }}
                            hidden
                          />
                        </label>

                        <div>
                          <label className="block text-[11.5px] font-bold text-[var(--ink)]">Tên thương hiệu đối tác</label>
                          <input
                            type="text"
                            value={award.brand}
                            onChange={(e) => {
                              const updated = [...awardsList];
                              updated[index].brand = e.target.value;
                              setAwardsList(updated);
                            }}
                            className="mt-1 w-full rounded border border-[var(--line)] px-3 py-1.5 text-[13.5px] font-extrabold"
                          />
                        </div>

                        <div>
                          <label className="block text-[11.5px] font-bold text-[var(--ink)]">Danh hiệu / Danh mục chứng nhận</label>
                          <textarea
                            rows={2}
                            value={award.title}
                            onChange={(e) => {
                              const updated = [...awardsList];
                              updated[index].title = e.target.value;
                              setAwardsList(updated);
                            }}
                            className="mt-1 w-full rounded border border-[var(--line)] px-3 py-1.5 text-[13px]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. INQUIRIES TAB */}
            {activeTab === "inquiries" && (
              <div className="space-y-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-[var(--ink)]">Khách Hàng Gửi Yêu Cầu</h2>
                    <p className="text-[14px] text-[var(--ink-muted)]">
                      Danh sách khách hàng gửi yêu cầu tư vấn báo giá từ form trên website.
                    </p>
                  </div>
                </div>

                {inquiriesList.length === 0 ? (
                  <div className="rounded-[var(--radius)] border border-[var(--line)] bg-white p-12 text-center text-slate-400">
                    <ChatCircleDots size={48} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-[15px] font-bold text-[var(--ink)]">Chưa có yêu cầu nào từ khách hàng</p>
                    <p className="mt-1 text-[13px]">Khi khách hàng điền form liên hệ, thông tin sẽ hiển thị tại đây.</p>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-white shadow-2xs">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[13.5px]">
                        <thead className="border-b border-[var(--line)] bg-slate-50 text-[12px] font-bold uppercase text-[var(--ink-muted)]">
                          <tr>
                            <th className="px-4 py-3">Khách hàng</th>
                            <th className="px-4 py-3">Nhu cầu / Sản phẩm</th>
                            <th className="px-4 py-3">Ghi chú</th>
                            <th className="px-4 py-3">Thời gian</th>
                            <th className="px-4 py-3">Trạng thái</th>
                            <th className="px-4 py-3 text-right">Xóa</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--line)]">
                          {inquiriesList.map((inq) => (
                            <tr key={inq.id} className="hover:bg-slate-50/70">
                              <td className="px-4 py-3">
                                <div>
                                  <strong className="block font-bold text-[var(--ink)]">{inq.customerName}</strong>
                                  <a
                                    href={`tel:${inq.phone}`}
                                    className="font-mono text-[13px] font-extrabold text-[var(--brand)] hover:underline"
                                  >
                                    {inq.phone}
                                  </a>
                                  {inq.email && <div className="text-[12px] text-slate-500">{inq.email}</div>}
                                </div>
                              </td>
                              <td className="px-4 py-3 font-semibold text-[var(--ink)]">{inq.serviceType}</td>
                              <td className="px-4 py-3 text-[13px] text-[var(--ink-muted)] max-w-xs">{inq.notes || "—"}</td>
                              <td className="px-4 py-3 text-[12px] text-[var(--ink-muted)]">
                                {new Date(inq.createdAt).toLocaleString("vi-VN")}
                              </td>
                              <td className="px-4 py-3">
                                <select
                                  value={inq.status}
                                  onChange={(e) =>
                                    updateInquiryStatus(inq.id, e.target.value as CustomerInquiry["status"])
                                  }
                                  aria-label={`Trạng thái yêu cầu của ${inq.customerName}`}
                                  className={`min-h-11 rounded-[var(--radius-sm)] px-3 py-1 text-[12px] font-bold ${
                                    inq.status === "new"
                                      ? "bg-red-100 text-red-700"
                                      : inq.status === "contacted"
                                      ? "bg-amber-100 text-amber-800"
                                      : "bg-emerald-100 text-emerald-800"
                                  }`}
                                >
                                  <option value="new">Mới nhận</option>
                                  <option value="contacted">Đã liên hệ</option>
                                  <option value="completed">Đã hoàn tất</option>
                                </select>
                              </td>
                              <td className="px-4 py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => deleteInquiry(inq.id)}
                                   className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] text-[var(--ink-muted)] hover:bg-[var(--danger-soft)] hover:text-[var(--danger)]"
                                  aria-label={`Xóa yêu cầu của ${inq.customerName}`}
                                >
                                  <Trash size={16} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <CatalogProvider>
      <AdminPageInner />
    </CatalogProvider>
  );
}
