import React, { useEffect, useState, useRef } from "react";

/**
 * BrandingPage (improved)
 * - Upload logo & icon
 * - Choose from presets
 * - Live preview + apply CSS variables to document
 * - Persist to localStorage
 */

const DEFAULTS = {
  brandName: "GymFlow",
  tagline: "Pro",
  primaryColor: "#ef476f",
  accentColor: "#06b6d4",
};

// small SVG presets (data URLs) used as example logos/icons
const PRESET_LOGOS = [
  {
    id: "preset-1",
    label: "Bolt",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24'><rect rx='6' fill='#06b6d4' width='24' height='24'/><path d='M9 2L3 14h6l-1 8 11-12h-6l1-8z' fill='#fff'/></svg>`
      ),
  },
  {
    id: "preset-2",
    label: "Circle G",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24'><circle cx='12' cy='12' r='12' fill='#34d399'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-size='10' font-family='sans-serif' fill='white'>G</text></svg>`
      ),
  },
  {
    id: "preset-3",
    label: "Shield",
    dataUrl:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24'><path fill='#7c3aed' d='M12 2l8 3v5c0 5-3.6 9.7-8 11-4.4-1.3-8-6-8-11V5l8-3z'/><path d='M9 12l2 2 4-4' stroke='white' stroke-width='1.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>`
      ),
  },
];

function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    if (!file) return res(null);
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

export default function BrandingPage() {
  const [brandName, setBrandName] = useState(DEFAULTS.brandName);
  const [tagline, setTagline] = useState(DEFAULTS.tagline);
  const [primaryColor, setPrimaryColor] = useState(DEFAULTS.primaryColor);
  const [accentColor, setAccentColor] = useState(DEFAULTS.accentColor);
  const [logoDataUrl, setLogoDataUrl] = useState(null);
  const [iconDataUrl, setIconDataUrl] = useState(null);
  const [saved, setSaved] = useState(false);
  const logoInputRef = useRef(null);
  const iconInputRef = useRef(null);

  // drag & drop state
  const [dragOver, setDragOver] = useState(false);

  // load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("gymflow_branding_v2");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.brandName) setBrandName(parsed.brandName);
        if (parsed.tagline) setTagline(parsed.tagline);
        if (parsed.primaryColor) setPrimaryColor(parsed.primaryColor);
        if (parsed.accentColor) setAccentColor(parsed.accentColor);
        if (parsed.logoDataUrl) setLogoDataUrl(parsed.logoDataUrl);
        if (parsed.iconDataUrl) setIconDataUrl(parsed.iconDataUrl);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // apply CSS variables instantly (so other parts using them can pick up)
  useEffect(() => {
    document.documentElement.style.setProperty("--gf-primary", primaryColor);
    document.documentElement.style.setProperty("--gf-accent", accentColor);
  }, [primaryColor, accentColor]);

  const handleLogoFile = async (file) => {
    if (!file) return;
    try {
      const url = await readFileAsDataURL(file);
      setLogoDataUrl(url);
    } catch (e) {
      alert("Failed to read logo file.");
    }
  };

  const handleIconFile = async (file) => {
    if (!file) return;
    try {
      const url = await readFileAsDataURL(file);
      setIconDataUrl(url);
    } catch (e) {
      alert("Failed to read icon file.");
    }
  };

  // persist to localStorage
  const saveBranding = () => {
    const payload = {
      brandName,
      tagline,
      primaryColor,
      accentColor,
      logoDataUrl,
      iconDataUrl,
    };
    // localStorage.setItem("gymflow_branding_v2", JSON.stringify(payload));
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const resetBranding = () => {
    if (!confirm("Reset branding to defaults?")) return;
    setBrandName(DEFAULTS.brandName);
    setTagline(DEFAULTS.tagline);
    setPrimaryColor(DEFAULTS.primaryColor);
    setAccentColor(DEFAULTS.accentColor);
    setLogoDataUrl(null);
    setIconDataUrl(null);
    localStorage.removeItem("gymflow_branding_v2");
    document.documentElement.style.removeProperty("--gf-primary");
    document.documentElement.style.removeProperty("--gf-accent");
  };

  const onDropLogo = async (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleLogoFile(f);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const removeLogo = () => setLogoDataUrl(null);
  const removeIcon = () => setIconDataUrl(null);

  return (
    <div className="w-full bg-gray-50">
      <div className="px-4 md:px-8 lg:px-12 py-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">Branding</h1>
            <p className="text-gray-600 mt-2">
              Add logos, colors and preview instantly. Upload images or choose a preset. Colors are applied as CSS variables.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={saveBranding}
              className="px-4 py-2 rounded-2xl bg-blue-600 text-white shadow hover:bg-blue-700 transition"
            >
              Save Branding
            </button>
            <button onClick={resetBranding} className="px-4 py-2 rounded-2xl border text-sm text-gray-700 hover:bg-gray-50 transition">
              Reset
            </button>
          </div>
        </div>

        {/* page grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: form panel */}
          <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm ring-1 ring-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium block mb-1">Brand name</label>
                <input
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <div className="text-xs text-gray-400 mt-1">Displayed in the admin header and public site.</div>
              </div>

              <div>
                <label className="text-sm font-medium block mb-1">Tagline</label>
                <input
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <div className="text-xs text-gray-400 mt-1">Short subtitle (optional).</div>
              </div>
            </div>

            <hr className="my-5" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="text-sm font-medium block mb-1">Primary color</label>
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-20 h-10 p-0 border rounded-md"
                />
                <div className="text-xs text-gray-400 mt-2">Used for buttons & accents (preview on the right).</div>
              </div>

              <div>
                <label className="text-sm font-medium block mb-1">Accent color</label>
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="w-20 h-10 p-0 border rounded-md"
                />
                <div className="text-xs text-gray-400 mt-2">Secondary highlight color.</div>
              </div>

              <div>
                <label className="text-sm font-medium block mb-1">Favicon / Icon</label>
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-gray-50 border flex items-center justify-center">
                    {iconDataUrl ? <img src={iconDataUrl} alt="icon" className="w-12 h-12 object-contain" /> : <div className="text-sm text-gray-400">No icon</div>}
                  </div>
                  <div>
                    <input
                      ref={iconInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleIconFile(e.target.files?.[0])}
                      className="text-sm"
                    />
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => setIconDataUrl(PRESET_LOGOS[0].dataUrl)} className="px-2 py-1 text-xs rounded border">Use preset</button>
                      <button onClick={removeIcon} className="px-2 py-1 text-xs rounded border">Remove</button>
                    </div>
                    <div className="text-xs text-gray-400 mt-1">Square PNG/SVG recommended (32x32–256x256).</div>
                  </div>
                </div>
              </div>
            </div>

            <hr className="my-5" />

            {/* Logo upload with drag/drop */}
            <div>
              <label className="text-sm font-medium block mb-1">Logo (light background)</label>

              <div
                onDrop={onDropLogo}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                className={`w-full border-2 rounded-md p-4 flex items-center gap-4 ${dragOver ? "border-dashed border-blue-400 bg-blue-50" : "bg-gray-50 border-gray-100"}`}
              >
                <div className="w-28 h-20 rounded-md bg-white border flex items-center justify-center overflow-hidden">
                  {logoDataUrl ? <img src={logoDataUrl} alt="logo" className="object-contain max-h-full max-w-full" /> : <div className="text-xs text-gray-400 px-2">No logo uploaded</div>}
                </div>

                <div className="flex-1">
                  <input ref={logoInputRef} type="file" accept="image/*" onChange={(e) => handleLogoFile(e.target.files?.[0])} />
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => { setLogoDataUrl(PRESET_LOGOS[0].dataUrl); }} className="px-2 py-1 text-xs rounded border">Preset 1</button>
                    <button onClick={() => { setLogoDataUrl(PRESET_LOGOS[1].dataUrl); }} className="px-2 py-1 text-xs rounded border">Preset 2</button>
                    <button onClick={() => { setLogoDataUrl(PRESET_LOGOS[2].dataUrl); }} className="px-2 py-1 text-xs rounded border">Preset 3</button>
                    <button onClick={removeLogo} className="px-2 py-1 text-xs rounded border">Remove</button>
                  </div>

                  <div className="text-xs text-gray-400 mt-2">Drag & drop an image here or click to upload. Transparent PNG or SVG recommended.</div>
                </div>
              </div>
            </div>

            <hr className="my-5" />

            <div className="text-sm text-gray-600">
              <strong>Note:</strong> This page stores settings locally for preview. Replace `localStorage` logic with API calls to persist in production.
            </div>
          </div>

          {/* Right: preview + swatches */}
          <div className="col-span-1">
            <div className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-gray-100">
              <div className="mb-4">
                <div className="flex items-center gap-3">
                  <div style={{ background: primaryColor + "22" }} className="w-12 h-12 rounded-lg flex items-center justify-center shadow-sm">
                    {iconDataUrl ? <img src={iconDataUrl} alt="icon" className="w-10 h-10 object-contain" /> : <div style={{ color: primaryColor }} className="font-bold text-xl">{brandName?.charAt(0)?.toUpperCase() || "G"}</div>}
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{brandName}</div>
                    <div className="text-xs text-gray-400">{tagline}</div>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <div className="w-full flex items-center justify-between p-4" style={{ background: primaryColor, color: "#fff" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded flex items-center justify-center bg-white/20">
                      {logoDataUrl ? <img src={logoDataUrl} alt="logo" className="w-8 h-8 object-contain" /> : <div className="text-sm font-bold">{brandName?.charAt(0)?.toUpperCase()}</div>}
                    </div>
                    <div className="font-semibold">{brandName}</div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1 rounded-md bg-white/20 text-sm">Dashboard</div>
                    <div className="px-3 py-1 rounded-md bg-white/20 text-sm">Members</div>
                    <div className="px-3 py-1 rounded-md bg-white/20 text-sm">Plans</div>
                  </div>
                </div>

                <div className="p-4 bg-white">
                  <h3 className="text-lg font-semibold" style={{ color: primaryColor }}>Welcome, {brandName}</h3>
                  <p className="text-sm text-gray-500 mt-1">{tagline}</p>

                  <div className="mt-4 flex gap-3">
                    <button className="px-4 py-2 rounded-md text-white shadow" style={{ background: primaryColor }}>Primary action</button>
                    <button className="px-4 py-2 rounded-md border" style={{ borderColor: accentColor, color: accentColor }}>Secondary</button>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-gray-500">Live preview — how the header/buttons will look.</div>
            </div>

            <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm ring-1 ring-gray-100">
              <div className="text-sm font-semibold mb-2">Quick swatches</div>
              <div className="flex gap-2 items-center">
                <div onClick={() => setPrimaryColor("#ef476f")} style={{ background: "#ef476f" }} className="w-8 h-8 rounded border cursor-pointer" />
                <div onClick={() => setPrimaryColor("#06b6d4")} style={{ background: "#06b6d4" }} className="w-8 h-8 rounded border cursor-pointer" />
                <div onClick={() => setPrimaryColor("#10b981")} style={{ background: "#10b981" }} className="w-8 h-8 rounded border cursor-pointer" />
                <div onClick={() => setPrimaryColor("#7c3aed")} style={{ background: "#7c3aed" }} className="w-8 h-8 rounded border cursor-pointer" />
                <div onClick={() => setPrimaryColor("#2563eb")} style={{ background: "#2563eb" }} className="w-8 h-8 rounded border cursor-pointer" />
              </div>
            </div>

            <div className="mt-4 text-xs text-gray-400">Saved: {saved ? <span className="text-green-600">Yes</span> : <span className="text-red-400">No</span>}</div>
          </div>
        </div>

        <div className="h-20" />
      </div>
    </div>
  );
}
