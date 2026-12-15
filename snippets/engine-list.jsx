export const EngineList = () => {
  const CATALOG_URL = "https://api.shapes.inc/engines/catalog";
  const PAGE_SIZE = 50;
  const NAMES = { "shapesinc/formless-v2": "Formless", "shapesinc/formless-v2.1": "Formless v2.1" };
  const FILTERS = [
    ["all", "All"],
    ["free", "Free"],
    ["premium", "Premium"],
    ["work", "For work"],
    ["unstable", "Unstable"],
  ];
  // Same sorts, names and rules as the engine picker on shapes.inc.
  const SORTS = [
    ["recommended", "Recommended"],
    ["score", "Highest score"],
    ["popular", "Most popular"],
    ["newest", "Newest"],
    ["cheapest", "Lowest cost"],
    ["name", "A to Z"],
  ];

  const [engines, setEngines] = useState(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("recommended");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(CATALOG_URL, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then((catalog) => {
        if (!Array.isArray(catalog)) throw new Error("bad catalog");
        const seen = new Set();
        const list = [];
        for (const group of catalog) {
          for (const option of (group && group.options) || []) {
            if (!option || typeof option.value !== "string" || seen.has(option.value)) continue;
            seen.add(option.value);
            const reasoning = option.reasoning_supported;
            const number = (value) => (value === null || value === undefined || !Number.isFinite(Number(value)) ? null : Number(value));
            list.push({
              id: option.value,
              name: NAMES[option.value] || option.label || option.value,
              maker: (option.provider && option.provider.name) || option.provider_name || "",
              free: !(option.premium === true || (group && group.premium === true)),
              credits: Number.isFinite(Number(option.estimated_credits_per_message))
                && option.estimated_credits_per_message !== null
                ? Number(option.estimated_credits_per_message) : null,
              images: option.vision_supported === true,
              thinks: reasoning === true || (typeof reasoning === "string" && reasoning !== "unsupported"),
              actions: (option.actions_supported !== undefined ? option.actions_supported : option.tools_supported) === true,
              work: option.agent_supported === true,
              released: Number(option.created_ts) || null,
              unstable: option.unstable === true,
              reason: option.unstable_reason && typeof option.unstable_reason === "object" ? option.unstable_reason : null,
              order: list.length,
              ratings: number(option.feedback_count) || 0,
              arena: number(option.arena_ratings && option.arena_ratings.overall),
              benchmark: number(option.benchmark_score),
            });
          }
        }
        // Score = place among engines rated on the same benchmark, so different scales stay comparable.
        const rated = { arena: [], benchmark: [] };
        for (const engine of list) {
          engine.source = engine.arena !== null ? "arena" : engine.benchmark !== null ? "benchmark" : null;
          engine.score = engine.source ? engine[engine.source] : null;
          engine.position = null;
          engine.top = null;
          if (engine.source) rated[engine.source].push(engine);
        }
        for (const group of Object.values(rated)) {
          group.sort((a, b) => b.score - a.score);
          group.forEach((engine, index) => {
            const previous = group[index - 1];
            engine.rank = previous && previous.score === engine.score ? previous.rank : index + 1;
            engine.position = (engine.rank - 1) / group.length;
            engine.top = Math.max(1, Math.ceil(engine.position * 100));
          });
        }
        if (active) setEngines(list);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const matches = (engine, key) => {
    if (key === "free") return engine.free;
    if (key === "premium") return !engine.free;
    if (key === "work") return engine.work;
    if (key === "unstable") return engine.unstable;
    return true;
  };

  const cost = (engine) => {
    if (engine.free) return "Free";
    if (engine.credits === null) return "Premium";
    const value = engine.credits >= 10 ? Math.round(engine.credits)
      : engine.credits >= 1 ? Number(engine.credits.toFixed(1))
      : Number(engine.credits.toFixed(2));
    return `${value} ${value === 1 ? "credit" : "credits"} a reply`;
  };

  const month = (seconds) => {
    if (!seconds) return "";
    return new Date(seconds * 1000).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const ago = (seconds) => {
    const at = Number(seconds);
    if (!at) return "";
    const minutes = Math.max(0, Math.round((Date.now() / 1000 - at) / 60));
    if (minutes < 2) return "checked just now";
    if (minutes < 60) return `checked ${minutes} minutes ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 48) return `checked ${hours} ${hours === 1 ? "hour" : "hours"} ago`;
    return `checked ${Math.round(hours / 24)} days ago`;
  };

  const count = (value) =>
    new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);

  const desc = (a, b) => (a === b ? 0 : a === null ? 1 : b === null ? -1 : b - a);
  const asc = (a, b) => (a === b ? 0 : a === null ? 1 : b === null ? -1 : a - b);
  const compare = (a, b) => {
    if (sort === "recommended") return a.order - b.order;
    // Unstable engines can't be picked, so every other sort lists them last.
    if (a.unstable !== b.unstable) return a.unstable ? 1 : -1;
    if (sort === "score") {
      return asc(a.position, b.position)
        || (a.source === b.source ? desc(a.score, b.score) : 0)
        || desc(a.ratings, b.ratings)
        || a.order - b.order;
    }
    if (sort === "popular") return desc(a.ratings, b.ratings) || a.order - b.order;
    if (sort === "newest") return desc(a.released, b.released) || a.order - b.order;
    if (sort === "cheapest") {
      // Free engines first, then premium ones by what a reply costs.
      if (a.free !== b.free) return a.free ? -1 : 1;
      if (a.free) return a.order - b.order;
      return asc(a.credits, b.credits) || a.order - b.order;
    }
    return a.name.localeCompare(b.name, undefined, { sensitivity: "base" }) || a.order - b.order;
  };

  const detail = (engine) => {
    if (sort === "score") return engine.top !== null ? `Top ${engine.top}% by score` : "No score yet";
    if (sort === "popular" && engine.ratings > 0) return `${count(engine.ratings)} ratings`;
    return "";
  };

  const link = (id) => `https://shapes.inc/engines/${id === "shapesinc/formless-v2" ? "formless-v2" : id}`;

  if (failed) {
    return (
      <p className="sx-engines-note">
        Couldn't load the live list. See <a href="https://shapes.inc/engines">shapes.inc/engines</a>.
      </p>
    );
  }

  if (!engines) {
    return <p className="sx-engines-note" aria-live="polite">Loading the live list…</p>;
  }

  const counts = Object.fromEntries(FILTERS.map(([key]) => [key, engines.filter((engine) => matches(engine, key)).length]));
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const shown = engines.filter((engine) => {
    if (!matches(engine, filter)) return false;
    const text = `${engine.name} ${engine.id} ${engine.maker}`.toLowerCase();
    return words.every((word) => text.includes(word));
  }).sort(compare);
  const visible = showAll ? shown : shown.slice(0, PAGE_SIZE);

  return (
    <div className="sx-engines">
      <p className="sx-engines-totals">
        Right now: <strong>{counts.all}</strong> engines, <strong>{counts.free}</strong> free,{" "}
        <strong>{counts.work}</strong> for work, <strong>{counts.unstable}</strong> unstable.
      </p>

      <div className="sx-engines-controls">
        <input
          className="sx-engines-search"
          type="search"
          placeholder="Search engines or makers"
          aria-label="Search engines or makers"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setShowAll(false);
          }}
        />
        <label className="sx-engines-sort">
          <span>Sort</span>
          <select
            aria-label="Sort engines"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              setShowAll(false);
            }}
          >
            {SORTS.map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </label>
        <div className="sx-engines-filters" role="group" aria-label="Filter engines">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="sx-engines-chip"
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key);
                setShowAll(false);
              }}
            >
              {label} <span className="sx-engines-count">{counts[key]}</span>
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="sx-engines-note">No engines match. Clear the search or pick another filter.</p>
      ) : (
        <div className="sx-engines-scroll">
          <table className="sx-engines-table">
            <thead>
              <tr>
                <th>Engine</th>
                <th>Cost</th>
                <th>Can</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((engine) => {
                const can = [
                  engine.images && "Images",
                  engine.thinks && "Thinks",
                  engine.actions && "Actions",
                  engine.work && "For work",
                ].filter(Boolean);
                return (
                  <tr key={engine.id}>
                    <td className="sx-engines-name">
                      <a href={link(engine.id)}>{engine.name}</a>
                      <div className="sx-engines-sub">
                        {[engine.maker, month(engine.released), detail(engine)].filter(Boolean).join(" · ")}
                      </div>
                      {engine.unstable ? (
                        <div className="sx-engines-status">
                          <span className="sx-engines-unstable">Unstable</span>
                          <div className="sx-engines-sub">
                            {(engine.reason && engine.reason.text) || "Failing our health checks right now."}
                            {engine.reason && ago(engine.reason.checked_at) ? ` (${ago(engine.reason.checked_at)})` : ""}
                          </div>
                        </div>
                      ) : null}
                    </td>
                    <td className="sx-engines-cost">{cost(engine)}</td>
                    <td className="sx-engines-can">
                      {can.length ? (
                        <span className="sx-engines-tags">
                          {can.map((tag) => (
                            <span key={tag} className="sx-engines-tag">{tag}</span>
                          ))}
                        </span>
                      ) : (
                        <span className="sx-engines-sub">Chat only</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {!showAll && shown.length > PAGE_SIZE ? (
        <button type="button" className="sx-engines-more" onClick={() => setShowAll(true)}>
          Show all {shown.length}
        </button>
      ) : null}
    </div>
  );
};
