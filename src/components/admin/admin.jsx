import React, { useState } from "react";
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Palette,
  Images,
  Users,
  ChartNoAxesCombined,
  LogOut,
  ExternalLink,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Eye,
  EyeOff,
  Menu,
  Sparkles,
} from "lucide-react";

const EMAIL = "admin@wallstory.com";
const PASSWORD = "WallStory@123";
const K = {
  session: "wallstory-admin-session",
  products: "wallstory-admin-products",
  colours: "wallstory-admin-colours",
  inspiration: "wallstory-admin-inspiration",
};
const initialProducts = [
  {
    id: "p1",
    name: "Signature Interior Emulsion",
    category: "Interior Paints",
    description: "Smooth, elegant walls with a refined matte finish.",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
    status: "Active",
  },
  {
    id: "p2",
    name: "Luxury Velvet Finish",
    category: "Special Finishes",
    description: "A soft velvet texture that adds depth to your walls.",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    status: "Active",
  },
  {
    id: "p3",
    name: "Weather Shield Exterior",
    category: "Exterior Paints",
    description: "Long-lasting protection with beautiful exterior colour.",
    price: "₹1,799",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    status: "Active",
  },
  {
    id: "p4",
    name: "Wall Primer Pro",
    category: "Primers",
    description: "A reliable foundation for an even, lasting finish.",
    price: "₹899",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
    status: "Active",
  },
  {
    id: "p5",
    name: "Soft Touch Matte",
    category: "Interior Paints",
    description: "Understated elegance for contemporary interiors.",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
    status: "Active",
  },
  {
    id: "p6",
    name: "Textured Stone Finish",
    category: "Special Finishes",
    description: "Create statement walls with natural-looking texture.",
    price: "₹2,199",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    status: "Active",
  },
];
const initialColours = [
  { id: "c1", name: "Warm Ivory", hex: "#F5F0E8", family: "Neutrals" },
  { id: "c2", name: "Soft Beige", hex: "#E4DDD1", family: "Neutrals" },
  { id: "c3", name: "Mocha", hex: "#795548", family: "Browns" },
  { id: "c4", name: "Espresso", hex: "#3B2418", family: "Browns" },
  { id: "c5", name: "Dusty Rose", hex: "#C9A69A", family: "Pinks" },
  { id: "c6", name: "Sage Green", hex: "#9BA58B", family: "Greens" },
  { id: "c7", name: "Terracotta", hex: "#B87961", family: "Reds" },
];
const initialInspiration = [
  {
    id: "i1",
    title: "Minimal & Calm",
    category: "Mood",
    description: "Less clutter, more breathing space.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
  },
  {
    id: "i2",
    title: "Warm & Earthy",
    category: "Mood",
    description: "Natural textures and comforting tones.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace",
  },
  {
    id: "i3",
    title: "Modern Luxury",
    category: "Room",
    description: "Elegant spaces with timeless details.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
];
const sampleUsers = [
  {
    id: "u1",
    name: "Aarav Sharma",
    email: "aarav@example.com",
    joined: "12 Nov 2026",
    status: "Active",
  },
  {
    id: "u2",
    name: "Meera Kapoor",
    email: "meera@example.com",
    joined: "18 Nov 2026",
    status: "Active",
  },
  {
    id: "u3",
    name: "Riya Malhotra",
    email: "riya@example.com",
    joined: "22 Nov 2026",
    status: "Inactive",
  },
  {
    id: "u4",
    name: "Kabir Verma",
    email: "kabir@example.com",
    joined: "02 Dec 2026",
    status: "Active",
  },
];
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};
const persist = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(EMAIL);
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (email.trim().toLowerCase() === EMAIL && password === PASSWORD) {
      localStorage.setItem(K.session, "demo-session");
      navigate("/admin/dashboard", { replace: true });
    } else setError("Incorrect email or password. Please try again.");
  }
  return (
    <main className="min-h-screen bg-[#F5F0E8] flex items-center justify-center p-5 text-[#3B2418]">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-xl shadow-[#3B2418]/10">
        <section className="hidden md:flex flex-col justify-between bg-[#3B2418] text-[#F5F0E8] p-12 min-h-152.5">
          <div>
            <p className="text-3xl font-serif">
              WALL<span className="italic">STORY</span>
            </p>
            <p className="text-xs tracking-[4px] mt-3 text-[#C8BBAA]">
              ADMINISTRATION
            </p>
          </div>
          <div>
            <Sparkles size={30} className="text-[#B89A65] mb-6" />
            <h1 className="font-serif text-5xl leading-tight">
              Thoughtful spaces.
              <br />
              Beautifully managed.
            </h1>
            <p className="text-[#C8BBAA] leading-7 mt-6 max-w-sm">
              Manage your products, colours and inspiration content from one
              organised workspace.
            </p>
          </div>
          <p className="text-xs text-[#C8BBAA]/70">WALLSTORY · ADMIN PORTAL</p>
        </section>
        <section className="p-8 sm:p-12 md:p-14 flex flex-col justify-center">
          <a href="/" className="md:hidden text-2xl font-serif mb-10">
            WALL<span className="italic">STORY</span>
          </a>
          <span className="text-xs tracking-[3px] text-[#9A7864]">
            WELCOME BACK
          </span>
          <h2 className="font-serif text-4xl mt-3">Admin sign in</h2>
          <p className="text-sm text-[#795548] mt-3 mb-8">
            Enter your demo administrator credentials.
          </p>
          <form onSubmit={submit} className="space-y-5">
            <label className="block text-sm font-medium">
              Email address
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#E4DDD1] px-4 py-3 outline-none focus:border-[#795548]"
              />
            </label>
            <label className="block text-sm font-medium">
              Password
              <div className="mt-2 flex rounded-xl border border-[#E4DDD1] focus-within:border-[#795548]">
                <input
                  type={visible ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 outline-none"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setVisible((v) => !v)}
                  className="px-4 text-[#795548]"
                  aria-label="Toggle password"
                >
                  {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            {error && (
              <p
                role="alert"
                className="text-sm text-red-700 bg-red-50 rounded-lg p-3"
              >
                {error}
              </p>
            )}
            <button className="w-full rounded-full bg-[#6B351C] text-[#F5F0E8] py-3.5 font-medium hover:bg-[#3B2418]">
              Sign in to dashboard
            </button>
          </form>
          <div className="mt-7 rounded-xl bg-[#F5F0E8] p-4 text-xs text-[#795548] leading-6">
            <strong className="block text-[#3B2418] mb-1">
              Demo credentials
            </strong>
            Email: {EMAIL}
            <br />
            Password: {PASSWORD}
          </div>
          <a href="/" className="text-sm text-[#795548] mt-7">
            ← Return to WALLSTORY website
          </a>
          <p className="text-[11px] text-[#9A7864] mt-7">
            Demo-only frontend login; not secure production authentication.
          </p>
        </section>
      </div>
    </main>
  );
}

function Shell({ children, active }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Overview", path: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Products", path: "/admin/products", icon: Package },
    { label: "Colours", path: "/admin/colours", icon: Palette },
    { label: "Inspiration", path: "/admin/inspiration", icon: Images },
    { label: "Users", path: "/admin/users", icon: Users },
    { label: "Analytics", path: "/admin/analytics", icon: ChartNoAxesCombined },
  ];
  const logout = () => {
    localStorage.removeItem(K.session);
    navigate("/admin/login", { replace: true });
  };
  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#3B2418] lg:flex">
      {open && (
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#3B2418] text-[#F5F0E8] transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="px-7 py-8 border-b border-white/10">
          <p className="text-2xl font-serif">
            WALL<span className="italic">STORY</span>
          </p>
          <p className="text-[10px] tracking-[3px] text-[#C8BBAA] mt-2">
            ADMIN WORKSPACE
          </p>
        </div>
        <p className="px-5 pt-8 pb-3 text-[10px] tracking-[2px] text-[#C8BBAA]/70">
          MANAGEMENT
        </p>
        <nav className="px-3 space-y-1 flex-1">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${isActive ? "bg-[#F5F0E8] text-[#3B2418]" : "text-[#E4DDD1] hover:bg-white/10"}`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2">
          <a
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#E4DDD1] hover:bg-white/10"
          >
            <ExternalLink size={17} />
            Back to Website
          </a>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#E4DDD1] hover:bg-white/10"
          >
            <LogOut size={17} />
            Log out
          </button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="h-19 bg-white border-b border-[#EAE7E1] flex items-center justify-between px-5 md:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden p-2"
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-sm font-semibold">{active}</p>
              <p className="text-xs text-[#9A8A7C] mt-1">
                WALLSTORY / Admin / {active}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium">Administrator</p>
              <p className="text-xs text-[#9A8A7C]">Demo account</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#E4DDD1] flex items-center justify-center font-serif">
              A
            </div>
          </div>
        </header>
        <main className="p-5 md:p-9 max-w-375 mx-auto">{children}</main>
      </div>
    </div>
  );
}
function Heading({
  title,
  description,
  action,
  eyebrow = "CONTENT MANAGEMENT",
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
      <div>
        <p className="text-[10px] tracking-[3px] text-[#9A7864]">{eyebrow}</p>
        <h1 className="font-serif text-3xl md:text-4xl mt-2">{title}</h1>
        <p className="text-sm text-[#8C7A6C] mt-2">{description}</p>
      </div>
      {action}
    </div>
  );
}
function Stat({ label, value, note, icon: Icon }) {
  return (
    <div className="bg-white border border-[#EEEAE4] rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#8C7A6C]">{label}</p>
        <span className="w-10 h-10 rounded-xl bg-[#F5F0E8] text-[#795548] flex items-center justify-center">
          <Icon size={19} />
        </span>
      </div>
      <p className="text-3xl font-semibold mt-5">{value}</p>
      <p className="text-xs text-[#9A7864] mt-2">{note}</p>
    </div>
  );
}
function Overview({ products, colours, inspiration }) {
  const stats = [
    {
      label: "Products",
      value: products.length,
      note: "Catalogue entries",
      icon: Package,
    },
    {
      label: "Colour shades",
      value: colours.length,
      note: "Across colour families",
      icon: Palette,
    },
    {
      label: "Inspiration entries",
      value: inspiration.length,
      note: "Mood and room ideas",
      icon: Images,
    },
    {
      label: "Demo users",
      value: sampleUsers.length,
      note: "Sample records only",
      icon: Users,
    },
  ];
  return (
    <>
      <Heading
        eyebrow="YOUR WORKSPACE"
        title="Good to see you, Admin."
        description="A clear overview of your WALLSTORY content and activity."
      />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
      <div className="grid xl:grid-cols-3 gap-5 mt-6">
        <section className="xl:col-span-2 bg-white border border-[#EEEAE4] rounded-2xl p-6">
          <h2 className="font-serif text-2xl">Content overview</h2>
          <p className="text-xs text-[#9A8A7C] mt-1">
            Records stored in this browser
          </p>
          <div className="space-y-6 mt-8">
            {[
              { label: "Products", count: products.length, total: 12 },
              { label: "Colours", count: colours.length, total: 60 },
              { label: "Inspiration", count: inspiration.length, total: 12 },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span>{row.label}</span>
                  <span className="text-[#8C7A6C]">{row.count} entries</span>
                </div>
                <div className="h-2 rounded-full bg-[#F0ECE6]">
                  <div
                    className="h-2 rounded-full bg-[#9B705B]"
                    style={{
                      width: `${Math.min(100, (row.count / row.total) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-[#3B2418] text-[#F5F0E8] rounded-2xl p-6">
          <Sparkles className="text-[#B89A65]" />
          <h2 className="font-serif text-2xl mt-4">
            Your content, in one place.
          </h2>
          <p className="text-sm text-[#E4DDD1]/80 leading-7 mt-3">
            Maintain the product catalogue, colour library and inspiration
            content from one workspace.
          </p>
          <p className="text-xs text-[#C8BBAA] mt-8">
            Changes are saved in this browser using LocalStorage.
          </p>
        </section>
      </div>
      <div className="mt-6 bg-[#F5F0E8] border border-[#E4DDD1] rounded-2xl p-5 text-sm text-[#795548]">
        <strong>Demo environment:</strong> User records and analytics are sample
        data. No server or real customer accounts are connected.
      </div>
    </>
  );
}

function Manager({
  kind,
  title,
  description,
  items,
  setItems,
  fields,
  storageKey,
  preview,
}) {
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const filtered = items.filter((item) =>
    fields.some((f) =>
      String(item[f.key] || "")
        .toLowerCase()
        .includes(query.toLowerCase()),
    ),
  );
  const add = () => {
    setEditing("new");
    setForm(
      Object.fromEntries(
        fields.map((f) => [f.key, f.type === "color" ? "#C9A69A" : ""]),
      ),
    );
    setError("");
  };
  const edit = (item) => {
    setEditing(item.id);
    setForm({ ...item });
    setError("");
  };
  const close = () => {
    setEditing(null);
    setForm({});
    setError("");
  };
  const save = (e) => {
    e.preventDefault();
    if (fields.some((f) => !String(form[f.key] ?? "").trim())) {
      setError("Please complete all required fields.");
      return;
    }
    if (
      fields.some(
        (f) => f.type === "color" && !/^#[0-9A-Fa-f]{6}$/.test(form[f.key]),
      )
    ) {
      setError("Enter a valid hex code such as #C9A69A.");
      return;
    }
    const next =
      editing === "new"
        ? [{ ...form, id: `${kind}-${Date.now()}` }, ...items]
        : items.map((item) =>
            item.id === editing ? { ...item, ...form } : item,
          );
    setItems(next);
    persist(storageKey, next);
    close();
  };
  const remove = (id) => {
    if (!window.confirm("Delete this entry?")) return;
    const next = items.filter((item) => item.id !== id);
    setItems(next);
    persist(storageKey, next);
  };
  return (
    <>
      <Heading
        title={title}
        description={description}
        action={
          <button
            onClick={add}
            className="inline-flex items-center gap-2 rounded-full bg-[#6B351C] px-5 py-3 text-sm text-[#F5F0E8] hover:bg-[#3B2418]"
          >
            <Plus size={17} />
            Add{" "}
            {kind === "products"
              ? "product"
              : kind === "colours"
                ? "colour"
                : "entry"}
          </button>
        }
      />
      <div className="bg-white border border-[#EEEAE4] rounded-2xl overflow-hidden">
        <div className="p-4 md:p-5 border-b border-[#F0ECE6]">
          <div className="relative max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A8A7C]"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${kind}...`}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8F7F4] outline-none text-sm"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF9F7] text-[#8C7A6C]">
              <tr>
                <th className="px-5 py-4 font-medium">Preview</th>
                {fields.map((f) => (
                  <th
                    key={f.key}
                    className="px-5 py-4 font-medium whitespace-nowrap"
                  >
                    {f.label}
                  </th>
                ))}
                <th className="px-5 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE6]">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#FCFBF9]">
                  <td className="px-5 py-4">
                    {preview ? preview(item) : <Package size={19} />}
                  </td>
                  {fields.map((f) => (
                    <td key={f.key} className="px-5 py-4 min-w-32 max-w-64">
                      <span className="line-clamp-2">{item[f.key]}</span>
                    </td>
                  ))}
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => edit(item)}
                        aria-label="Edit"
                        className="p-2 rounded-lg text-[#795548] hover:bg-[#F5F0E8]"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => remove(item.id)}
                        aria-label="Delete"
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-12 text-center text-sm text-[#9A8A7C]">
              No entries found. Add your first entry to get started.
            </div>
          )}
        </div>
        <div className="px-5 py-3 border-t border-[#F0ECE6] text-xs text-[#9A8A7C]">
          Showing {filtered.length} of {items.length} entries · Saved in this
          browser
        </div>
      </div>
      {editing !== null && (
        <div className="fixed inset-0 z-50 bg-[#20160F]/40 flex items-center justify-center p-4">
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#F0ECE6]">
              <h2 className="font-serif text-2xl">
                {editing === "new" ? "Add new" : "Edit"}{" "}
                {kind === "colours"
                  ? "colour"
                  : kind === "inspiration"
                    ? "inspiration"
                    : "product"}
              </h2>
              <button
                onClick={close}
                aria-label="Close"
                className="p-2 rounded-lg hover:bg-[#F5F0E8]"
              >
                <X size={19} />
              </button>
            </div>
            <form onSubmit={save} className="p-6 space-y-4">
              {fields.map((f) => (
                <label
                  key={f.key}
                  className="block text-sm font-medium text-[#594236]"
                >
                  {f.label}
                  {f.type === "textarea" ? (
                    <textarea
                      rows="3"
                      value={form[f.key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [f.key]: e.target.value })
                      }
                      className="mt-2 w-full rounded-xl border border-[#E4DDD1] px-4 py-3 outline-none focus:border-[#795548]"
                    />
                  ) : (
                    <input
                      type="text"
                      value={form[f.key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [f.key]: e.target.value })
                      }
                      className="mt-2 w-full rounded-xl border border-[#E4DDD1] px-4 py-3 outline-none focus:border-[#795548]"
                    />
                  )}
                </label>
              ))}
              {error && <p className="text-sm text-red-700">{error}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={close}
                  className="px-5 py-2.5 rounded-full border border-[#E4DDD1] text-sm"
                >
                  Cancel
                </button>
                <button className="px-6 py-2.5 rounded-full bg-[#6B351C] text-white text-sm">
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
function UsersPage() {
  const [query, setQuery] = useState("");
  const users = sampleUsers.filter((u) =>
    `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Heading
        title="User management"
        description="Illustrative user records for your project demonstration."
      />
      <div className="mb-4 rounded-xl border border-[#E4DDD1] bg-[#F5F0E8] p-4 text-sm text-[#795548]">
        Fictional sample records only. No real user accounts are connected.
      </div>
      <div className="bg-white rounded-2xl border border-[#EEEAE4] overflow-hidden">
        <div className="p-5">
          <div className="relative max-w-sm">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A8A7C]"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sample users..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F8F7F4] outline-none text-sm"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF9F7] text-[#8C7A6C]">
              <tr>
                {["Name", "Email", "Joined", "Status"].map((x) => (
                  <th key={x} className="px-5 py-4 font-medium">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0ECE6]">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-4 font-medium">{u.name}</td>
                  <td className="px-5 py-4">{u.email}</td>
                  <td className="px-5 py-4">{u.joined}</td>
                  <td className="px-5 py-4">{u.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <p className="p-10 text-center text-sm text-[#9A8A7C]">
              No sample users found.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
function AnalyticsPage() {
  const bars = [42, 58, 48, 72, 61, 86, 68, 94, 74, 82, 66, 100];
  const groups = [
    {
      title: "Popular colour families",
      rows: [
        ["Neutrals", 82],
        ["Greens", 64],
        ["Browns", 51],
        ["Blues", 36],
      ],
    },
    {
      title: "Product category interest",
      rows: [
        ["Interior Paints", 74],
        ["Special Finishes", 58],
        ["Exterior Paints", 43],
        ["Primers", 29],
      ],
    },
  ];
  return (
    <>
      <Heading
        eyebrow="SAMPLE REPORTING"
        title="Analytics overview"
        description="Illustrative activity metrics for the dashboard demonstration."
      />
      <div className="mb-5 rounded-xl border border-[#E4DDD1] bg-[#F5F0E8] p-4 text-sm text-[#795548]">
        Demo analytics only. These are static sample values, not live website
        tracking.
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <Stat
          label="Demo visits"
          value="12,480"
          note="Illustrative monthly visits"
          icon={Eye}
        />
        <Stat
          label="Design saves"
          value="846"
          note="Illustrative saved designs"
          icon={Sparkles}
        />
        <Stat
          label="Popular family"
          value="Neutrals"
          note="Sample category insight"
          icon={Palette}
        />
      </div>
      <section className="bg-white border border-[#EEEAE4] rounded-2xl p-6 mt-6">
        <h2 className="font-serif text-2xl">Monthly website activity</h2>
        <p className="text-xs text-[#9A8A7C] mt-1">
          Sample activity index · Jan–Dec
        </p>
        <div className="h-64 flex items-end gap-2 sm:gap-4 mt-8 border-b border-l border-[#EEEAE4] px-3">
          {bars.map((v, i) => (
            <div
              key={i}
              className="flex-1 h-full flex flex-col justify-end items-center gap-2"
            >
              <div
                className="w-full max-w-12 rounded-t-md bg-[#B87961]"
                style={{ height: `${v}%` }}
              />
              <span className="text-[10px] text-[#9A8A7C]">
                {"JFMAMJJASOND"[i]}
              </span>
            </div>
          ))}
        </div>
      </section>
      <div className="grid md:grid-cols-2 gap-5 mt-6">
        {groups.map((group) => (
          <section
            key={group.title}
            className="bg-white border border-[#EEEAE4] rounded-2xl p-6"
          >
            <h2 className="font-serif text-xl">{group.title}</h2>
            {group.rows.map(([name, value]) => (
              <div key={name} className="mt-5">
                <div className="flex justify-between text-sm mb-2">
                  <span>{name}</span>
                  <span className="text-[#9A8A7C]">{value}%</span>
                </div>
                <div className="h-2 bg-[#F0ECE6] rounded-full">
                  <div
                    className="h-2 bg-[#9B705B] rounded-full"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}

function  Protected() {
  const [products, setProducts] = useState(() =>
    load(K.products, initialProducts),
  );

  const [colours, setColours] = useState(() =>
    load(K.colours, initialColours),
  );

  const [inspiration, setInspiration] = useState(() =>
    load(K.inspiration, initialInspiration),
  );

  if (!localStorage.getItem(K.session)) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <Routes>
      <Route
        path="dashboard"
        element={
          <Shell active="Overview">
            <Overview
              products={products}
              colours={colours}
              inspiration={inspiration}
            />
          </Shell>
        }
      />

      <Route
        path="products"
        element={
          <Shell active="Products">
            <Manager
              kind="products"
              title="Product management"
              description="Maintain the paints and finishes in your catalogue."
              items={products}
              setItems={setProducts}
              storageKey={K.products}
              fields={[
                { key: "name", label: "Product name" },
                { key: "category", label: "Category" },
                { key: "description", label: "Description", type: "textarea" },
                { key: "price", label: "Price" },
                { key: "image", label: "Image URL" },
                { key: "status", label: "Status" },
              ]}
              preview={(item) => (
                <img
                  src={item.image}
                  alt=""
                  className="w-12 h-12 rounded-lg object-cover"
                />
              )}
            />
          </Shell>
        }
      />

      <Route
        path="colours"
        element={
          <Shell active="Colours">
            <Manager
              kind="colours"
              title="Colour management"
              description="Maintain colour names, hex values and families."
              items={colours}
              setItems={setColours}
              storageKey={K.colours}
              fields={[
                { key: "name", label: "Colour name" },
                { key: "hex", label: "Hex code" },
                { key: "family", label: "Colour family" },
              ]}
              preview={(item) => (
                <span
                  className="block w-12 h-12 rounded-lg border border-black/10"
                  style={{ backgroundColor: item.hex }}
                />
              )}
            />
          </Shell>
        }
      />

      <Route
        path="inspiration"
        element={
          <Shell active="Inspiration">
            <Manager
              kind="inspiration"
              title="Inspiration management"
              description="Manage mood boards, room ideas and inspiration cards."
              items={inspiration}
              setItems={setInspiration}
              storageKey={K.inspiration}
              fields={[
                { key: "title", label: "Title" },
                { key: "category", label: "Category" },
                { key: "description", label: "Description", type: "textarea" },
                { key: "image", label: "Image URL" },
              ]}
              preview={(item) => (
                <img
                  src={item.image}
                  alt=""
                  className="w-12 h-12 rounded-lg object-cover"
                />
              )}
            />
          </Shell>
        }
      />

      <Route
        path="users"
        element={
          <Shell active="Users">
            <UsersPage />
          </Shell>
        }
      />

      <Route
        path="analytics"
        element={
          <Shell active="Analytics">
            <AnalyticsPage />
          </Shell>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/admin/dashboard" replace />}
      />
    </Routes>
  );
}

export default function AdminApp() {
  return (
    <Routes>
      <Route
        path="/admin/login"
        element={<Login />}
      />

      <Route
        path="/admin/*"
        element={<Protected />}
      />
    </Routes>
  );
}
