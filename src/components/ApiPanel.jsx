// src/components/ApiPanel.jsx
import React, { useState, useMemo, useEffect } from "react";
import axios from "axios";
import endpoints from "../data/endpoints";
import AutoTestResults from "./AutoTestResults";

const SCENARIO_INDEX_KEY = "scenario:index"; // kayıtlı senaryo isim listesi

function ApiPanel() {
  // Genel UI state
  const [loadingLabel, setLoadingLabel] = useState(null);
  const [error, setError] = useState(null); // orta panelde göstermiyoruz ama AutoTestResults için tutuyoruz
  const [successMessage, setSuccessMessage] = useState("");
  const [openGroups, setOpenGroups] = useState({});
  const [currentRunningLabel, setCurrentRunningLabel] = useState("");

  // Manuel senaryo
  const [manualMode, setManualMode] = useState(false);
  const [scenario, setScenario] = useState([]); // seçilen uçlar sırası
  const [runScenarioToken, setRunScenarioToken] = useState(0); // tetikleyici

  // Response stack (orta panel)
  const [responses, setResponses] = useState([]); // {id,label,ok,ms,method,url,body,time}
  const pushResponse = (r) => setResponses((prev) => [r, ...prev]);
  const clearResponses = () => setResponses([]);
  const removeResponse = (id) =>
    setResponses((prev) => prev.filter((x) => x.id !== id));

  // Senaryo kaydet/yükle UI
  const [scenarioName, setScenarioName] = useState("");
  const [savedNames, setSavedNames] = useState([]);
  const [selectedName, setSelectedName] = useState("");

  // Gruplama
  const groupedEndpoints = useMemo(() => {
    const groups = {};
    endpoints.forEach((ep) => {
      const groupName = ep.url.split("/api/")[1]?.split("/")[0] || "Other";
      if (!groups[groupName]) groups[groupName] = [];
      groups[groupName].push(ep);
    });
    return groups;
  }, []);

  // ===== Senaryo index yardımcıları =====
  const readIndex = () => {
    try {
      const raw = localStorage.getItem(SCENARIO_INDEX_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const writeIndex = (names) => {
    const uniq = [...new Set(names)];
    localStorage.setItem(SCENARIO_INDEX_KEY, JSON.stringify(uniq));
    setSavedNames(uniq);
  };

  const saveScenario = (name) => {
    if (!name) return;
    localStorage.setItem(`scenario:${name}`, JSON.stringify(scenario));
    const idx = readIndex();
    if (!idx.includes(name)) writeIndex([...idx, name]);
  };

  const loadScenario = (name) => {
    const raw = localStorage.getItem(`scenario:${name}`);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      setScenario(Array.isArray(parsed) ? parsed : []);
    } catch {}
  };

  const deleteScenario = (name) => {
    localStorage.removeItem(`scenario:${name}`);
    const idx = readIndex().filter((n) => n !== name);
    writeIndex(idx);
    if (selectedName === name) setSelectedName("");
  };

  useEffect(() => {
    setSavedNames(readIndex());
  }, []);

  // ===== Sol panel yardımcıları =====
  const toggleGroup = (groupName) => {
    setOpenGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const toggleScenarioItem = (ep) => {
    setScenario((prev) => {
      const i = prev.findIndex((x) => x.label === ep.label && x.url === ep.url);
      if (i === -1) return [...prev, ep]; // ekle
      const copy = [...prev];
      copy.splice(i, 1); // çıkar
      return copy;
    });
  };

  const clearScenario = () => setScenario([]);

  // ===== Soldan tekli çalıştırma (manuel mod kapalıyken) =====
  const sendRequest = async (endpoint) => {
  setError(null);
  setSuccessMessage("");
  setLoadingLabel(endpoint.label);
  setCurrentRunningLabel(endpoint.label);

  const t0 = performance.now();

  try {
    const config = {
      method: endpoint.method,
      url: endpoint.url,
    };

    // 🔧 QUERY/BODY kararları (PUT + query, body yok)
    const baseParams = endpoint.params || {};
    const finalParams = { ...baseParams };
    if (endpoint.addCallParam) finalParams.call = false; // sadece istersen

    const hasParams = Object.keys(finalParams).length > 0;
    const hasBody = endpoint.data && !endpoint.queryOnly; // queryOnly ise body ASLA gönderme

    if (endpoint.method === "GET") {
      if (hasParams) config.params = finalParams;
    } else if (endpoint.method === "PUT") {
      // PUT + query (Swagger görüntüsündeki gibi)
      if (hasParams) config.params = finalParams;
      if (hasBody) config.data = endpoint.data; // queryOnly değilse body eklenebilir
    } else {
      // POST/DELETE vs.
      if (hasParams) config.params = finalParams;
      if (hasBody) config.data = endpoint.data;
    }

    // Revoke Token özel case
    if (endpoint.label === "Revoke Token") {
      const refreshToken = localStorage.getItem("refreshToken");
      config.data = { token: refreshToken };
    }

    // Auth header
    const token = localStorage.getItem("token");
    config.headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };

    // İstek
    const response = await axios(config);
    const t1 = performance.now();
    const ms = Math.round(t1 - t0);

    // Login/Revoke side-effects
    if (endpoint.label === "Login" && response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("refreshToken", response.data.refreshToken);
    }
    if (endpoint.label === "Revoke Token" && response.status === 200) {
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
    }

    const hasError = response.data?.errorCode || response.data?.ErrorCode;
    if (!hasError) setSuccessMessage("✅ Başarılı!");
    else setError(response.data);

    // Orta panel kartına yaz
    pushResponse({
      id: crypto.randomUUID?.() || String(Date.now()),
      label: endpoint.label,
      ok: !hasError,
      ms,
      method: config.method,
      url: config.url,
      body: response.data,
      time: new Date().toISOString(),
    });
  } catch (err) {
    const t1 = performance.now();
    const ms = Math.round(t1 - t0);

    const statusCode = err.response?.status ?? "N/A";
    const statusText = err.response?.statusText ?? "Bilinmiyor";
    const errorBody = err.response?.data;
    setError(
      `🛑 ${statusCode} ${statusText}\n` +
        (typeof errorBody === "object"
          ? JSON.stringify(errorBody, null, 2)
          : errorBody || err.message || "Bilinmeyen hata")
    );

    pushResponse({
      id: crypto.randomUUID?.() || String(Date.now()),
      label: endpoint.label,
      ok: false,
      ms,
      method: endpoint.method,
      url: endpoint.url,
      body: { error: errorBody || err.message || "Bilinmeyen hata" },
      time: new Date().toISOString(),
    });
  } finally {
    setLoadingLabel(null);
    setCurrentRunningLabel("");
  }
};


  return (
    <>
      {/* Sol Panel */}
      <div className="container">
        <h1 className="title">🔗 API Test Paneli</h1>

        {/* ===== Manuel Seç & Senaryo Kontrolleri (tema uyumlu) ===== */}
        <div className="controls-card" style={{ marginBottom: 14 }}>
          {/* Satır 1 */}
          <div className="controls-row" style={{ justifyContent: "space-between" }}>
            <label className="label-toggle">
              <input
                type="checkbox"
                checked={manualMode}
                onChange={(e) => setManualMode(e.target.checked)}
              />
              Manuel Seç
            </label>
            <span className="badge">{scenario.length} adım</span>
          </div>

          {/* Satır 2 */}
          <div className="controls-row" style={{ marginTop: 8 }}>
            <button
              className="btn"
              onClick={() => {
                clearResponses(); // ▶ yeni senaryoya temiz başla
                setRunScenarioToken((t) => t + 1);
              }}
              disabled={!manualMode || scenario.length === 0}
              title="Seçtiğin adımları sırayla çalıştır"
            >
              ▶ Senaryoyu Çalıştır
            </button>

            <button
              className="btn btn-ghost"
              onClick={clearScenario}
              disabled={!manualMode || scenario.length === 0}
              title="Seçilen adımları temizle"
            >
              Seçimi Temizle
            </button>
          </div>

          {/* İpucu */}
          <div className="hint" style={{ marginTop: 6 }}>
            {manualMode
              ? "Soldan uçlara tıkla → sıraya eklenir/çıkar. Yeşil rozet sırasını gösterir."
              : "Manuel mod kapalı. Soldan tıklayınca uç tekil çalışır. Tüm uçlar için START TEST butonuna basın."}
          </div>

          {/* Kaydet (İsim Öner kaldırıldı) */}
          <div
            className="controls-grid"
            style={{ marginTop: 6, gridTemplateColumns: "1fr auto" }}
          >
            <input
              className="input"
              value={scenarioName}
              onChange={(e) => setScenarioName(e.target.value)}
              placeholder="Senaryo adı"
              disabled={!manualMode}
            />
            <button
              className="btn"
              onClick={() => saveScenario(scenarioName.trim())}
              disabled={!manualMode || !scenario.length || !scenarioName.trim()}
            >
              Kaydet
            </button>
          </div>

          {/* Yükle/Sil */}
          <div className="controls-grid">
            <select
              className="select"
              value={selectedName}
              onChange={(e) => setSelectedName(e.target.value)}
              disabled={!manualMode || savedNames.length === 0}
            >
              <option value="">
                {savedNames.length ? "Kayıtlı senaryolar" : "Kayıt yok"}
              </option>
              {savedNames.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>

            <button
              className="btn"
              onClick={() => selectedName && loadScenario(selectedName)}
              disabled={!manualMode || !selectedName}
            >
              Yükle
            </button>

            <button
              className="btn btn-danger"
              onClick={() => selectedName && deleteScenario(selectedName)}
              disabled={!manualMode || !selectedName}
            >
              Sil
            </button>
          </div>
        </div>

        {/* Endpoint Grupları */}
        {Object.entries(groupedEndpoints).map(([groupName, groupItems]) => (
          <div key={groupName} className="group-box">
            <h2
              onClick={() => toggleGroup(groupName)}
              style={{
                cursor: "pointer",
                userSelect: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>📂 {groupName}</span>
              <span>{openGroups[groupName] ? "▲" : "▼"}</span>
            </h2>

            {openGroups[groupName] && (
              <div>
                {groupItems.map((endpoint, idx) => {
                  const idxInScenario = scenario.findIndex(
                    (x) => x.label === endpoint.label && x.url === endpoint.url
                  );
                  const inScenario = idxInScenario !== -1;

                  return (
                    <button
                      key={idx}
                      onClick={() =>
                        manualMode ? toggleScenarioItem(endpoint) : sendRequest(endpoint)
                      }
                      disabled={loadingLabel === endpoint.label}
                      style={{
                        position: "relative",
                        display: "block",
                        width: "100%",
                        marginBottom: "6px",
                        paddingRight: "36px",
                        border: inScenario ? "2px solid #2ecc71" : undefined,
                      }}
                    >
                      {loadingLabel === endpoint.label ? "⏳ " : ""}
                      {endpoint.label}

                      {/* sıra rozeti */}
                      {manualMode && inScenario && (
                        <span
                          style={{
                            position: "absolute",
                            right: 8,
                            top: "50%",
                            transform: "translateY(-50%)",
                            minWidth: 22,
                            height: 22,
                            lineHeight: "22px",
                            textAlign: "center",
                            borderRadius: "999px",
                            background: "#2ecc71",
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: 12,
                          }}
                          title="Senaryo sırası"
                        >
                          {idxInScenario + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Orta Panel — sadece cevaplar (scrollable, hata metni yok) */}
      <div className="response-panel" style={{ maxHeight: "70vh", overflowY: "auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <div style={{ fontWeight: 700 }}>
            {currentRunningLabel ? `🧪 Çalışan: ${currentRunningLabel}` : "📦 Cevaplar"}
          </div>
          <div>
            {responses.length > 0 && (
              <button onClick={clearResponses} style={{ fontSize: 12 }}>
                Temizle
              </button>
            )}
          </div>
        </div>

        {responses.length === 0 && (
          <div style={{ opacity: 0.7 }}>
            Henüz cevap yok. Soldan bir uç çalıştır ya da senaryoyu başlat.
          </div>
        )}

        {responses.map((r) => (
          <div
            key={r.id}
            style={{
              position: "relative",
              border: "1px solid #e5e7eb",
              borderLeft: `6px solid ${r.ok ? "#16a34a" : "#dc2626"}`,
              borderRadius: 8,
              padding: "10px 12px",
              marginBottom: 10,
              background: "#fff",
            }}
          >
            {/* tekil sil */}
            <button
              onClick={() => removeResponse(r.id)}
              title="Bu cevabı sil"
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                border: "none",
                background: "#f3f4f6",
                borderRadius: 6,
                padding: "2px 8px",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              ✕
            </button>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <div style={{ fontWeight: 700 }}>
                {r.ok ? "✅" : "❌"} {r.label}{" "}
                <span style={{ opacity: 0.7, fontWeight: 400 }}>
                  ({r.method} {r.url})
                </span>
              </div>
              <div style={{ opacity: 0.8 }}>
                ⏱ {r.ms} ms • {new Date(r.time).toLocaleString()}
              </div>
            </div>
            <pre style={{ marginTop: 8, overflow: "auto" }}>
              {JSON.stringify(r.body, null, 2)}
            </pre>
          </div>
        ))}
      </div>

      {/* Sağ Panel — Otomatik/Manuel koşum motoru */}
      <div className="test-panel">
        <AutoTestResults
          setError={setError}
          setSuccessMessage={setSuccessMessage}
          setCurrentRunningLabel={setCurrentRunningLabel}
          // orta panel kartlarına yazalım:
          pushResponse={pushResponse}
          // manuel bilgiler
          manualMode={manualMode}
          scenarioEndpoints={scenario}
          runScenarioToken={runScenarioToken}
          // sağdaki START TEST'e basınca da temiz başlasın:
          clearResponses={clearResponses}
        />
      </div>
    </>
  );
}

export default ApiPanel;
