import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import endpoints from "../data/endpoints";

function AutoTestResults({
  setError,
  setSuccessMessage,
  setCurrentRunningLabel,
  pushResponse,
  manualMode,
  scenarioEndpoints,
  runScenarioToken,
}) {
  const [results, setResults] = useState([]);
  const [running, setRunning] = useState(false);
  const [errorSummary, setErrorSummary] = useState("");
  const [lastRole, setLastRole] = useState(""); // 🔹 Rol değişimi için

  const resultContainerRef = useRef(null);
  const cancelRef = useRef(false);

  const wait = (ms) => new Promise((res) => setTimeout(res, ms));

  useEffect(() => {
    resultContainerRef.current?.scrollIntoView({ behavior: "auto" });
  }, [results]);

  useEffect(() => {
    if (manualMode && scenarioEndpoints?.length > 0) {
      runTest(scenarioEndpoints);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runScenarioToken]);

  const runTest = async (list = endpoints) => {
    setRunning(true);
    setResults([]);
    setErrorSummary("");
    cancelRef.current = false;

    const tempResults = [];

    for (const endpoint of list) {
      if (cancelRef.current) break;

      const label = endpoint.label;
      let responseTime = 0;
      let start;
      let config = {};

      if (setCurrentRunningLabel) setCurrentRunningLabel(label);

      try {
        config = { method: endpoint.method, url: endpoint.url };

        const baseParams = endpoint.params || {};
        const finalParams = { ...baseParams };
        if (endpoint.addCallParam) finalParams.call = false;

        const hasParams = Object.keys(finalParams).length > 0;
        const hasBody = endpoint.data && !endpoint.queryOnly;

        if (endpoint.method === "GET") {
          if (hasParams) config.params = finalParams;
        } else if (endpoint.method === "PUT") {
          if (hasParams) config.params = finalParams;
          if (hasBody) config.data = endpoint.data;
        } else {
          if (hasParams) config.params = finalParams;
          if (hasBody) config.data = endpoint.data;
        }

        if (label === "Revoke Token") {
          const refreshToken = localStorage.getItem("refreshToken");
          config.data = { token: refreshToken };
        }

        const token = localStorage.getItem("token");
        config.headers = {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        };

        start = performance.now();
        const res = await axios(config);
        const end = performance.now();
        responseTime = Math.round(end - start);

        if (label === "Login" && res.data.token) {
          localStorage.setItem("token", res.data.token);
          localStorage.setItem("refreshToken", res.data.refreshToken);
        }
        if (label === "Revoke Token" && res.status === 200) {
          localStorage.removeItem("token");
          localStorage.removeItem("refreshToken");
        }

        const ok = !(res.data?.errorCode || res.data?.ErrorCode);

        const result = {
          label,
          success: ok,
          responseTime,
          method: config.method,
          url: config.url,
          request: config.params || config.data || null,
        };

        tempResults.push(result);
        setResults((prev) => [...prev, result]);
        setSuccessMessage("✅ Başarılı!");
        setError(null);

        // 🔹 Rol değişimini kontrol et
        const currentRole =
          res.data?.role ||
          (res.data?.isAdmin !== undefined
            ? res.data.isAdmin
              ? "SiteAdmin"
              : "User"
            : null);

        if (currentRole && lastRole && currentRole !== lastRole) {
          const roleChange = {
            label: "ROLE CHANGE",
            success: true,
            responseTime: 0,
            method: config.method,
            url: config.url,
            request: { from: lastRole, to: currentRole },
          };
          tempResults.push(roleChange);
          setResults((prev) => [...prev, roleChange]);

          pushResponse?.({
            id: crypto.randomUUID?.() || String(Date.now()),
            label: "ROLE CHANGE",
            ok: true,
            ms: 0,
            method: config.method,
            url: config.url,
            body: { from: lastRole, to: currentRole },
            time: new Date().toISOString(),
          });
        }

        if (currentRole) setLastRole(currentRole);

        pushResponse?.({
          id: crypto.randomUUID?.() || String(Date.now()),
          label,
          ok,
          ms: responseTime,
          method: config.method,
          url: config.url,
          body: res.data,
          time: new Date().toISOString(),
        });
      } catch (err) {
        const end = performance.now();
        responseTime = Math.round(end - start);

        const statusCode = err.response?.status ?? "N/A";
        const message = err.response?.data?.message || err.message || "Bilinmeyen hata";

        const result = {
          label,
          success: false,
          responseTime,
          method: config.method,
          url: config.url,
          request: config.params || config.data || null,
          statusCode,
          message,
        };

        tempResults.push(result);
        setResults((prev) => [...prev, result]);
        setSuccessMessage("");
        setError(`${statusCode} - ${message}`);

        pushResponse?.({
          id: crypto.randomUUID?.() || String(Date.now()),
          label,
          ok: false,
          ms: responseTime,
          method: config.method,
          url: config.url,
          body: { error: message },
          time: new Date().toISOString(),
        });
      }

      await wait(1500);
    }

    setRunning(false);
    if (setCurrentRunningLabel) setCurrentRunningLabel("");

    const failed = tempResults.filter((r) => !r.success);
    const summary = failed
      .map(
        (r) => `❌ ${r.label}:\n  ${r.statusCode || ""} ${r.message || ""}`.trim()
      )
      .join("\n\n");

    if (cancelRef.current) {
      setErrorSummary(summary);
      setError(null);
      setSuccessMessage("⛔ Test iptal edildi.");
    } else if (failed.length > 0) {
      setErrorSummary(summary);
      setError(null);
      setSuccessMessage("❌ Bazı uçlar başarısız oldu.");
    } else {
      setErrorSummary("");
      setError(null);
      setSuccessMessage("🚀 Hepsi tamamlandı!");
    }
  };

  const downloadJSON = () => {
    const now = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `api-response-${now}.json`;
    const blob = new Blob([JSON.stringify(results, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
  };

  const totalTime = results.reduce((sum, r) => sum + r.responseTime, 0);

  return (
    <div style={{ display: "flex", height: "100%" }}>
      <div style={{ flex: 3, display: "flex", flexDirection: "column" }}>
        <button onClick={() => runTest()} disabled={running}>
          {running ? "Testing..." : "START TEST"}
        </button>

        <button
          onClick={() => (cancelRef.current = true)}
          disabled={!running}
          style={{ marginTop: "10px", backgroundColor: "#e74c3c", color: "white" }}
        >
          Stop Test
        </button>

        <button
          onClick={downloadJSON}
          disabled={results.length === 0}
          style={{ marginTop: "10px" }}
        >
          Kaydet (JSON)
        </button>

        <div
          style={{
            marginTop: "15px",
            flex: 1,
            overflowY: "auto",
            paddingRight: "6px",
          }}
        >
          <ul className="test-result-list" style={{ listStyle: "none", paddingLeft: 0 }}>
            {results.map((res, i) => (
              <li
                key={i}
                style={{
                  marginBottom: "8px",
                  fontWeight: "bold",
                  color: res.success ? "green" : "red",
                }}
              >
                {res.success ? "✅" : "❌"} {res.label} – {res.responseTime}ms
                {res.label === "ROLE CHANGE" && (
                  <span style={{ color: "blue", marginLeft: "8px" }}>
                    ({res.request.from} → {res.request.to})
                  </span>
                )}
                {!res.success && res.statusCode && (
                  <span>
                    {" "}
                    – {res.statusCode} {res.message}
                  </span>
                )}
              </li>
            ))}
            <div ref={resultContainerRef} />
          </ul>

          {results.length > 0 && (
            <div style={{ marginTop: "15px", fontSize: "13px" }}>
              <strong>⏱ Toplam Response Süresi:</strong> {totalTime}ms
            </div>
          )}
        </div>
      </div>

      {errorSummary && (
        <div
          style={{
            flex: 3.5,
            marginLeft: "20px",
            backgroundColor: "#f8d7da",
            color: "#721c24",
            padding: "15px",
            border: "1px solid #f5c6cb",
            borderRadius: "6px",
            maxHeight: "600px",
            overflowY: "auto",
            whiteSpace: "pre-wrap",
            fontSize: "14px",
          }}
        >
          <strong>🚫 Hata Özeti:</strong>
          <br />
          {errorSummary}
        </div>
      )}
    </div>
  );
}

export default AutoTestResults;
