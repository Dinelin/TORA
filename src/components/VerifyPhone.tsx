import React, { useEffect, useState, useRef } from "react";

/**
 * VerifyPhone component
 * - fetches plain TXT list from /contacts/TORA_bank_contacts_50.txt
 * - parses lines into { id, name, phone, source }
 * - allows user to input a phone number (or part) and searches the list
 */

function normalizePhone(s = "") {
  if (!s) return "";
  const keepPlus = s.trim().startsWith("+") ? "+" : "";
  const digits = s.replace(/[^\d]/g, "");
  return keepPlus + digits;
}

function parseTxtToRecords(txt) {
  const lines = txt.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const records = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const parts = line.split(/\s[—-]\s/);
    let first = parts[0].replace(/^\d+\.\s*/, "").trim();

    if (parts.length >= 3) {
      const name = first;
      const phone = parts[1].trim();
      const source = parts.slice(2).join(" — ").trim();
      records.push({
        id: records.length + 1,
        name,
        phone,
        phoneNorm: normalizePhone(phone),
        source
      });
    } else if (parts.length === 2) {
      const name = first;
      const rest = parts[1].trim();
      const phoneMatch = rest.match(/(\+?\d[\d\-\s\(\)]{5,}\d)/);
      if (phoneMatch) {
        const phone = phoneMatch[0].trim();
        const source = rest.replace(phoneMatch[0], "").trim() || "source not provided";
        records.push({
          id: records.length + 1,
          name,
          phone,
          phoneNorm: normalizePhone(phone),
          source
        });
      } else {
        records.push({
          id: records.length + 1,
          name,
          phone: rest,
          phoneNorm: normalizePhone(rest),
          source: ""
        });
      }
    } else {
      const dashParts = line.split(/—| - |-/);
      if (dashParts.length >= 2) {
        const name = dashParts[0].replace(/^\d+\.\s*/, "").trim();
        const phone = dashParts[1].trim();
        records.push({
          id: records.length + 1,
          name,
          phone,
          phoneNorm: normalizePhone(phone),
          source: dashParts.slice(2).join(" — ").trim() || ""
        });
      } else {
        records.push({
          id: records.length + 1,
          name: line,
          phone: "",
          phoneNorm: "",
          source: ""
        });
      }
    }
  }
  return records;
}

export default function VerifyPhone() {
  const [records, setRecords] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | ready | error
  const [error, setError] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false); // <-- yangi flag
  const inputRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      setStatus("loading");
      try {
        const res = await fetch("/contacts/TORA_bank_contacts_50.txt", {cache: "no-store"});
        if (!res.ok) throw new Error("Contacts file not found (fetch returned " + res.status + ")");
        const txt = await res.text();
        const parsed = parseTxtToRecords(txt);
        setRecords(parsed);
        setStatus("ready");
      } catch (e) {
        console.error("Failed to load contacts:", e);
        setError(e.message);
        setStatus("error");
      }
    };
    load();
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSearch(e) {
    e && e.preventDefault();
    setSearchPerformed(true); // flagni o'rnatamiz
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const qNorm = normalizePhone(query);
    const matches = records.filter(r => {
      if (qNorm && r.phoneNorm) {
        return r.phoneNorm.includes(qNorm) || qNorm.includes(r.phoneNorm);
      }
      const low = query.toLowerCase();
      return (
        (r.name && r.name.toLowerCase().includes(low)) ||
        (r.source && r.source.toLowerCase().includes(low))
      );
    });
    setResults(matches);
  }

  return (
    <div id="verify" className="py-16 bg-gradient-to-br from-purple-900 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-2">Verify Phone Contact</h2>
        <p className="text-blue-100 mb-6">Telefon raqamini tekshirish • Проверка телефонного номера</p>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-6 mb-6">
          {status === "loading" && <p>Loading contact database…</p>}
          {status === "error" && <p className="text-red-300">Error loading contacts: {error}</p>}
          {status === "ready" && (
            <>
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  aria-label="Phone or company name"
                  placeholder="+998712001515 or Kapitalbank or 200-15-15"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-900"
                />
                <button
                  onClick={handleSearch}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-semibold"
                  type="submit"
                >
                  Tekshirish
                </button>
              </form>

              <p className="mt-3 text-sm text-blue-100">
                Qidiruv raqam formatiga moslashadi — + va raqamlar, yoki ism bo'yicha qidirish.
              </p>

              <div className="mt-6">
                {searchPerformed && results.length === 0 && query.trim() !== "" && (
                  <div className="bg-yellow-50 text-yellow-900 p-4 rounded-lg">
                    <strong>Natija:</strong> Shubxali yoki bizning bazada bunday raqam yo'q.
                  </div>
                )}

                {results.length > 0 && (
                  <div>
                    <p className="mb-3 text-sm text-blue-100">{results.length} natija topildi:</p>
                    <ul className="space-y-3">
                      {results.map(r => (
                        <li key={r.id} className="bg-white rounded-lg p-4 text-gray-900 shadow-sm">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="font-semibold text-lg">{r.name}</div>
                              <div className="text-sm mt-1">
                                <span className="font-medium">Telefon:</span>{" "}
                                <a href={`tel:${r.phoneNorm}`} className="text-blue-600 underline">
                                  {r.phone || r.phoneNorm}
                                </a>
                              </div>
                              {r.source && (
                                <div className="text-sm mt-1">
                                  <span className="font-medium">Manba:</span>{" "}
                                  <a href={r.source.startsWith("http") ? r.source : "#"} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                                    {r.source}
                                  </a>
                                </div>
                              )}
                            </div>
                            <div className="text-xs text-gray-500 ml-4">
                              id: {r.id}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-sm text-blue-100">
          <p className="font-semibold mb-2">TEST REJIMIDA ISHLAMOQDA</p>
          <ul className="list-disc pl-5">
            <li>❗️Bazi ishonch raqamlari hozircha bazada mavjud emas❗️</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
