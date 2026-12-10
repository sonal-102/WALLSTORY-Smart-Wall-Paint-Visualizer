import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  RotateCcw,
  Download,
  Search,
  Pipette,
  Eye,
  EyeOff,
  ImagePlus,
  Bookmark,
  Trash2,
  Home,
  Copy,
  PaintBucket,
} from "lucide-react";


const DEFAULT_COLOUR = "#C9A69A";
const DEFAULT_OPACITY = 70;
const MAX_FILE_MB = 10;

const colourFamilies = {
  Whites: [
    { name: "Pure White", hex: "#FFFFFF" },
    { name: "Snow White", hex: "#F5F5F5" },
    { name: "Ivory", hex: "#F5F0E8" },
    { name: "Pearl", hex: "#EAE0D5" },
    { name: "Cream", hex: "#FFFDD0" },
  ],
  Neutrals: [
    { name: "Warm Beige", hex: "#DCC7AA" },
    { name: "Sand", hex: "#C2B280" },
    { name: "Almond", hex: "#EADDCA" },
    { name: "Oatmeal", hex: "#D8C3A5" },
    { name: "Linen", hex: "#E6D5B8" },
  ],
  Browns: [
    { name: "Mocha", hex: "#795548" },
    { name: "Walnut", hex: "#773F1A" },
    { name: "Chocolate", hex: "#4E2A1E" },
    { name: "Caramel", hex: "#C68E52" },
    { name: "Cocoa", hex: "#6B351C" },
  ],
  Greys: [
    { name: "Silver Grey", hex: "#C0C0C0" },
    { name: "Ash Grey", hex: "#B2BEB5" },
    { name: "Slate", hex: "#708090" },
    { name: "Charcoal", hex: "#36454F" },
    { name: "Dove Grey", hex: "#DCDCDC" },
  ],
  Blues: [
    { name: "Sky Blue", hex: "#87CEEB" },
    { name: "Ocean Blue", hex: "#0077BE" },
    { name: "Navy", hex: "#000080" },
    { name: "Powder Blue", hex: "#B0E0E6" },
    { name: "Royal Blue", hex: "#4169E1" },
  ],
  Greens: [
    { name: "Sage", hex: "#9BA58B" },
    { name: "Olive", hex: "#808000" },
    { name: "Mint", hex: "#98FF98" },
    { name: "Emerald", hex: "#50C878" },
    { name: "Forest Green", hex: "#228B22" },
  ],
  Pinks: [
    { name: "Blush Pink", hex: "#F4C2C2" },
    { name: "Dusty Rose", hex: "#C9A69A" },
    // Was the same hex as Blush Pink, so both swatches lit up together.
    { name: "Baby Pink", hex: "#F8D7E3" },
    { name: "Mauve", hex: "#E0B0FF" },
    { name: "Rose Pink", hex: "#FF66CC" },
  ],
  Purples: [
    { name: "Lavender", hex: "#E6E6FA" },
    { name: "Lilac", hex: "#C8A2C8" },
    { name: "Plum", hex: "#8E4585" },
    { name: "Violet", hex: "#8F00FF" },
    { name: "Orchid", hex: "#DA70D6" },
  ],
  Yellows: [
    { name: "Butter Yellow", hex: "#FFF1A8" },
    { name: "Mustard", hex: "#FFDB58" },
    { name: "Golden", hex: "#FFD700" },
    { name: "Lemon", hex: "#FFF44F" },
    { name: "Honey", hex: "#EB9605" },
  ],
  Reds: [
    { name: "Terracotta", hex: "#B87961" },
    { name: "Coral", hex: "#FF7F50" },
    { name: "Brick Red", hex: "#CB4154" },
    { name: "Wine", hex: "#722F37" },
    { name: "Rust", hex: "#B7410E" },
  ],
};

const categories = ["All", ...Object.keys(colourFamilies)];

const allColours = Object.entries(colourFamilies).flatMap(([category, shades]) =>
  shades.map((shade) => ({ ...shade, category }))
);


const getColourName = (hex) =>
  allColours.find((s) => s.hex.toLowerCase() === hex.toLowerCase())?.name ||
  "Custom colour";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--espresso)";


function StepTitle({ number, children }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 font-serif text-xl">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--espresso) font-sans text-sm text-(--ivory)">
        {number}
      </span>
      {children}
    </h2>
  );
}

function Visualizer() {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [selectedColour, setSelectedColour] = useState(DEFAULT_COLOUR);
  const [opacity, setOpacity] = useState(DEFAULT_OPACITY);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showOriginal, setShowOriginal] = useState(false);
  const [toast, setToast] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const [savedDesigns, setSavedDesigns] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wallstory-designs")) || [];
    } catch {
      return [];
    }
  });

  const [sessionLoaded, setSessionLoaded] = useState(false);

  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const toastTimer = useRef(null);

  const selectedName = getColourName(selectedColour);

  const filteredColours = allColours.filter((shade) => {
    const matchesCategory =
      selectedCategory === "All" || shade.category === selectedCategory;
    const matchesSearch = shade.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2500);
  };

  useEffect(() => () => clearTimeout(toastTimer.current), []);

 

  useEffect(() => {
    try {
      const session = JSON.parse(localStorage.getItem("wallstory-session"));

      if (session?.image) {
        setImage(session.image);
        setSelectedColour(session.colour || DEFAULT_COLOUR);
        setOpacity(session.opacity ?? DEFAULT_OPACITY);
      }
    } catch {
      localStorage.removeItem("wallstory-session");
    }

    setSessionLoaded(true);
  }, []);

  
  const renderPreview = () => {
    const canvas = canvasRef.current;
    const originalImage = imageRef.current;

    if (!canvas || !originalImage) return;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(originalImage, 0, 0);

    if (showOriginal) return;

    ctx.save();
    ctx.globalAlpha = opacity / 100;
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = selectedColour;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  };

  

  const processFile = (file) => {
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      showToast("Please upload a JPG or PNG image.");
      return;
    }

    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      showToast(`Please choose an image smaller than ${MAX_FILE_MB} MB.`);
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();

      img.onload = () => {
        const maxSize = 1600;
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));

        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = Math.round(img.width * scale);
        tempCanvas.height = Math.round(img.height * scale);

        const ctx = tempCanvas.getContext("2d");
        ctx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height);

        setImage(tempCanvas.toDataURL("image/jpeg", 0.8));
        setShowOriginal(false);
      };

      img.src = event.target.result;
    };

    reader.readAsDataURL(file);
  };

  const handleImageUpload = (e) => {
    processFile(e.target.files[0]);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files[0]);
  };

  const handleReset = () => {
    setImage(null);
    setSelectedColour(DEFAULT_COLOUR);
    setOpacity(DEFAULT_OPACITY);
    setSearch("");
    setSelectedCategory("All");
    setShowOriginal(false);
    imageRef.current = null;

    localStorage.removeItem("wallstory-session");
    showToast("Everything has been reset.");
  };



  useEffect(() => {
    if (!image) {
      imageRef.current = null;
      return;
    }

    const img = new Image();

    img.onload = () => {
      const canvas = canvasRef.current;

      if (!canvas) return;

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      imageRef.current = img;
      renderPreview();
    };

    img.src = image;

    return () => {
      img.onload = null;
    };
  }, [image]);

  useEffect(() => {
    renderPreview();
  }, [selectedColour, opacity, showOriginal]);

 
  useEffect(() => {
    if (!sessionLoaded) return;

    if (!image) {
      localStorage.removeItem("wallstory-session");
      return;
    }

    try {
      localStorage.setItem(
        "wallstory-session",
        JSON.stringify({ image, colour: selectedColour, opacity })
      );
    } catch {
      console.warn("Unable to save the current session.");
    }
  }, [image, selectedColour, opacity, sessionLoaded]);

  /* ---------- Download, copy, save, delete ---------- */

  const handleDownload = () => {
    const canvas = canvasRef.current;

    if (!canvas || !image) return;

    const link = document.createElement("a");
    link.download = `wallstory-${selectedName.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleCopyHex = async () => {
    const hex = selectedColour.toUpperCase();

    try {
      await navigator.clipboard.writeText(hex);
      showToast(`Copied ${hex}`);
    } catch {
      showToast("Couldn't copy. Please copy the code by hand.");
    }
  };

  const handleSaveDesign = () => {
    const canvas = canvasRef.current;

    if (!canvas || !image) return;

    // Saving while viewing the original would store a design with no colour.
    if (showOriginal) {
      showToast("Switch back to the colour preview to save this design.");
      return;
    }

    const maxSize = 1000;
    const scale = Math.min(1, maxSize / Math.max(canvas.width, canvas.height));

    const resizedCanvas = document.createElement("canvas");
    resizedCanvas.width = Math.round(canvas.width * scale);
    resizedCanvas.height = Math.round(canvas.height * scale);

    const ctx = resizedCanvas.getContext("2d");
    ctx.drawImage(canvas, 0, 0, resizedCanvas.width, resizedCanvas.height);

    const newDesign = {
      id: Date.now(),
      image: resizedCanvas.toDataURL("image/jpeg", 0.7),
      colour: selectedColour,
      opacity,
      createdAt: new Date().toLocaleDateString(),
    };

    const updatedDesigns = [newDesign, ...savedDesigns];

    try {
      localStorage.setItem("wallstory-designs", JSON.stringify(updatedDesigns));
      setSavedDesigns(updatedDesigns);
      showToast("Design saved.");
    } catch {
      showToast("Storage is full. Delete a saved design and try again.");
    }
  };

  const handleDeleteDesign = (id) => {
    const updatedDesigns = savedDesigns.filter((design) => design.id !== id);

    try {
      localStorage.setItem("wallstory-designs", JSON.stringify(updatedDesigns));
      setSavedDesigns(updatedDesigns);
      setConfirmDeleteId(null);
      showToast("Design deleted.");
    } catch {
      showToast("Unable to update saved designs.");
    }
  };


  const handleUseDesignColour = (design) => {
    setSelectedColour(design.colour);
    setOpacity(design.opacity > 0 ? design.opacity : DEFAULT_OPACITY);
    setShowOriginal(false);
    showToast(`Applied ${getColourName(design.colour)}`);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };



  return (
    <div className="relative min-h-svh bg-(--ivory) px-4 pb-12 pt-6 text-(--espresso) sm:px-6 md:px-10">
      <button
        onClick={() => navigate("/")}
        aria-label="Go to home"
        className={`absolute left-4 top-6 z-30 rounded-full p-2 text-(--mocha) transition-colors hover:bg-(--beige) hover:text-(--espresso) sm:left-6 md:left-10 ${focusRing}`}
      >
        <Home size={21} strokeWidth={1.7} />
      </button>

      <div className="mx-auto max-w-7xl">
        <header className="mb-8 pt-10 text-center md:mb-10">
          <p className="text-sm tracking-widest text-(--mocha)">
            Your space, your colours
          </p>

          <h1 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl">
            Smart Wall Visualizer
          </h1>

          <p className="mx-auto mt-3 max-w-md text-(--mocha)">
            Experiment with colours and bring your walls to life.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[360px_1fr] lg:gap-8">
         
          <section
            aria-label="Room preview"
            className="sticky top-2 z-20 self-start rounded-3xl bg-white p-3 shadow-sm shadow-amber-950/10 sm:p-5 lg:order-2 lg:top-6 lg:p-8"
          >
            {image ? (
              <div className="flex flex-col items-center">
                <canvas
                  ref={canvasRef}
                  aria-label="Room preview with the chosen paint colour"
                  className="max-h-[38vh] max-w-full rounded-xl object-contain sm:max-h-[50vh] lg:max-h-162.5"
                />

                <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-9 w-9 shrink-0 rounded-full border border-(--taupe)"
                      style={{ backgroundColor: selectedColour }}
                    />
                    <div className="leading-tight">
                      <p className="text-sm font-semibold">{selectedName}</p>
                      <p className="text-xs uppercase text-(--mocha)">
                        {selectedColour} · {opacity}%
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowOriginal(!showOriginal)}
                    aria-pressed={showOriginal}
                    className={`flex items-center gap-2 rounded-lg bg-(--ivory) px-4 py-2.5 text-sm transition-colors hover:bg-(--beige) ${focusRing}`}
                  >
                    {showOriginal ? <Eye size={18} /> : <EyeOff size={18} />}
                    {showOriginal ? "Show colour preview" : "View original"}
                  </button>
                </div>

                <p className="mt-3 text-center text-xs text-(--mocha)">
                  The colour is applied to the whole image, not just the walls.
                </p>
              </div>
            ) : (
              <div className="flex min-h-48 flex-col items-center justify-center text-center lg:min-h-125">
                <ImagePlus size={45} className="text-(--taupe)" />

                <h2 className="mt-4 font-serif text-xl">Your room preview</h2>

                <p className="mt-2 text-(--mocha)">
                  Upload a photo to start experimenting.
                </p>
              </div>
            )}
          </section>

          <aside className="space-y-8 rounded-3xl bg-white p-5 shadow-sm shadow-amber-950/10 sm:p-6 lg:order-1">
           
            <div>
              <StepTitle number="1">Upload your room</StepTitle>

              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--espresso) ${
                  isDragging
                    ? "border-(--espresso) bg-(--beige)"
                    : "border-(--taupe) hover:bg-(--ivory)"
                }`}
              >
                <Upload size={22} />
                <span className="font-medium">
                  {image ? "Choose a different photo" : "Choose a room photo"}
                </span>
                <span className="text-sm text-(--mocha)">
                  or drag and drop it here
                </span>

                <input
                  type="file"
                  accept="image/png, image/jpeg"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>

              <p className="mt-2 text-xs text-(--mocha)">
                JPG or PNG, up to {MAX_FILE_MB} MB
              </p>
            </div>

           
            <div>
              <StepTitle number="2">Choose your shade</StepTitle>

              <div className="relative mb-4">
                <Search
                  size={18}
                  className="absolute left-3 top-3 text-(--mocha)"
                />

                <input
                  type="text"
                  placeholder="Search shades..."
                  aria-label="Search shades"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-(--taupe) py-2 pl-10 pr-3 outline-none focus:border-(--cocoa) focus:ring-2 focus:ring-(--cocoa)/20"
                />
              </div>

              <div className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                    className={`shrink-0 rounded-full px-3 py-2 text-xs transition-colors ${focusRing} ${
                      selectedCategory === category
                        ? "bg-(--espresso) text-white"
                        : "bg-(--ivory) text-(--espresso) hover:bg-(--beige)"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-5 gap-x-2 gap-y-3 sm:grid-cols-8 lg:grid-cols-5">
                {filteredColours.map((shade) => {
                  const isSelected =
                    selectedColour.toLowerCase() === shade.hex.toLowerCase();

                  return (
                    <button
                      key={shade.name}
                      onClick={() => setSelectedColour(shade.hex)}
                      aria-pressed={isSelected}
                      aria-label={`${shade.name} ${shade.hex}`}
                      title={`${shade.name} - ${shade.hex}`}
                      className={`flex flex-col items-center gap-1 rounded-lg p-1 ${focusRing}`}
                    >
                      <span
                        style={{ backgroundColor: shade.hex }}
                        className={`h-10 w-10 rounded-full border-2 transition-transform motion-reduce:transition-none ${
                          isSelected
                            ? "scale-110 border-(--espresso)"
                            : "border-gray-200"
                        }`}
                      />

                      <span className="text-center text-[11px] leading-tight">
                        {shade.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {filteredColours.length === 0 && (
                <p className="py-5 text-center text-sm text-(--mocha)">
                  No shades found.
                </p>
              )}

              <div className="mt-6 border-t border-(--beige) pt-5">
                <h3 className="mb-3 flex items-center gap-2 font-semibold">
                  <Pipette size={18} />
                  Custom colour
                </h3>

                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    aria-label="Pick any colour"
                    value={selectedColour}
                    onChange={(e) => setSelectedColour(e.target.value)}
                    className="h-12 w-12 cursor-pointer rounded-lg"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{selectedName}</p>
                    <p className="text-xs uppercase text-(--mocha)">
                      {selectedColour}
                    </p>
                  </div>

                  <button
                    onClick={handleCopyHex}
                    aria-label="Copy colour code"
                    title="Copy colour code"
                    className={`rounded-lg p-2.5 text-(--mocha) transition-colors hover:bg-(--beige) hover:text-(--espresso) ${focusRing}`}
                  >
                    <Copy size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Step 3: adjust and save */}
            <div>
              <StepTitle number="3">Adjust and save</StepTitle>

              <div className="mb-2 flex justify-between">
                <label htmlFor="opacity" className="font-semibold">
                  Colour opacity
                </label>
                <span className="text-sm">{opacity}%</span>
              </div>

              <input
                id="opacity"
                type="range"
                min="0"
                max="100"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-(--cocoa)"
              />

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  onClick={handleDownload}
                  disabled={!image}
                  className={`flex items-center justify-center gap-2 rounded-lg bg-(--espresso) p-3 text-white transition-colors hover:bg-(--cocoa) disabled:opacity-40 ${focusRing}`}
                >
                  <Download size={18} />
                  Download
                </button>

                <button
                  onClick={handleSaveDesign}
                  disabled={!image}
                  className={`flex items-center justify-center gap-2 rounded-lg bg-(--cocoa) p-3 text-white transition-colors hover:bg-(--espresso) disabled:opacity-40 ${focusRing}`}
                >
                  <Bookmark size={18} />
                  Save design
                </button>

                <button
                  onClick={handleReset}
                  className={`col-span-2 flex items-center justify-center gap-2 rounded-lg bg-(--ivory) p-3 transition-colors hover:bg-(--beige) ${focusRing}`}
                >
                  <RotateCcw size={18} />
                  Reset
                </button>
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-14 md:mt-20" aria-labelledby="saved-heading">
          <div className="mb-8 text-center">
            <p className="text-sm tracking-widest text-(--mocha)">
              Your creative collection
            </p>

            <h2
              id="saved-heading"
              className="mt-3 font-serif text-3xl md:text-4xl"
            >
              Saved designs
            </h2>

            <p className="mt-2 text-(--mocha)">
              Revisit the colours and designs you have created.
            </p>
          </div>

          {savedDesigns.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedDesigns.map((design) => (
                <div
                  key={design.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm shadow-amber-950/10"
                >
                  <img
                    src={design.image}
                    alt={`Saved room design in ${getColourName(design.colour)}`}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover"
                  />

                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-8 w-8 shrink-0 rounded-full border border-(--taupe)"
                        style={{ backgroundColor: design.colour }}
                      />

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          {getColourName(design.colour)}
                        </p>
                        <p className="text-xs uppercase text-(--mocha)">
                          {design.colour} · {design.opacity}% opacity
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs text-(--mocha)">
                      Saved on {design.createdAt}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {confirmDeleteId === design.id ? (
                        <>
                          <button
                            onClick={() => handleDeleteDesign(design.id)}
                            className={`rounded-lg bg-red-600 px-3 py-2 text-sm text-white transition-colors hover:bg-red-700 ${focusRing}`}
                          >
                            Delete
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className={`rounded-lg bg-(--ivory) px-3 py-2 text-sm transition-colors hover:bg-(--beige) ${focusRing}`}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleUseDesignColour(design)}
                            className={`flex items-center gap-2 rounded-lg bg-(--ivory) px-3 py-2 text-sm transition-colors hover:bg-(--beige) ${focusRing}`}
                          >
                            <PaintBucket size={16} />
                            Use this colour
                          </button>

                          <a
                            href={design.image}
                            download={`wallstory-${getColourName(design.colour)
                              .toLowerCase()
                              .replace(/\s+/g, "-")}.jpg`}
                            aria-label="Download this saved design"
                            title="Download"
                            className={`rounded-lg p-2 text-(--mocha) transition-colors hover:bg-(--beige) hover:text-(--espresso) ${focusRing}`}
                          >
                            <Download size={18} />
                          </a>

                          <button
                            onClick={() => setConfirmDeleteId(design.id)}
                            aria-label="Delete this saved design"
                            title="Delete design"
                            className={`ml-auto rounded-lg p-2 text-(--mocha) transition-colors hover:bg-red-50 hover:text-red-600 ${focusRing}`}
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm shadow-amber-950/10">
              <Bookmark size={40} className="mx-auto text-(--taupe)" />

              <h3 className="mt-4 font-serif text-xl">No saved designs yet</h3>

              <p className="mt-2 text-sm text-(--mocha)">
                Pick a colour you like and choose Save design. It will appear
                here.
              </p>
            </div>
          )}
        </section>
      </div>

     
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        {toast && (
          <p className="rounded-full bg-(--espresso) px-5 py-3 text-sm text-(--ivory) shadow-lg">
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}

export default Visualizer;