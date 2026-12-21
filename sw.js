<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes, viewport-fit=cover" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="Carteira" />
  <meta name="theme-color" content="#0a081d" />
  <title>Carteira Saúde</title>

  <script src="https://accounts.google.com/gsi/client" async defer></script>

  <style>
    :root {
      --bg-top: #141226;
      --bg-bottom: #070611;
      --surface: rgba(255, 255, 255, 0.09);
      --surface-strong: rgba(255, 255, 255, 0.96);
      --border: rgba(255, 255, 255, 0.14);
      --text: #f5f5f7;
      --muted: rgba(245, 245, 247, 0.64);
      --accent: #0a84ff;
      --radius: 22px;
      --brightness: 1.18;
      --contrast: 1.14;
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

    html, body {
      margin: 0;
      min-height: 100dvh;
      background: linear-gradient(180deg, var(--bg-top) 0%, var(--bg-bottom) 100%);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
      overflow-x: hidden;
    }

    .app {
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: max(16px, env(safe-area-inset-top)) 16px max(20px, env(safe-area-inset-bottom));
      max-width: 460px;
      margin: 0 auto;
      gap: 16px;
    }

    .topbar { display: flex; align-items: center; gap: 10px; }

    .segmented {
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1fr;
      padding: 3px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .segmented button {
      border: 0;
      background: transparent;
      color: var(--muted);
      font-size: 14px;
      font-weight: 600;
      padding: 9px 12px;
      border-radius: 999px;
      cursor: pointer;
      transition: background 0.25s ease, color 0.25s ease, transform 0.15s ease;
    }

    .segmented button.active {
      background: var(--surface-strong);
      color: #090a12;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
    }

    .icon-btn {
      width: 42px;
      height: 42px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 17px;
      display: grid;
      place-items: center;
      cursor: pointer;
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .stage-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 14px;
    }

    .card-shadow {
      width: 100%;
      aspect-ratio: 1.586 / 1;
      perspective: 1600px;
      filter: drop-shadow(0 24px 36px rgba(0, 0, 0, 0.55));
    }

    .card-3d {
      width: 100%;
      height: 100%;
      position: relative;
      transform-style: preserve-3d;
      -webkit-transform-style: preserve-3d;
      transition: transform 0.72s cubic-bezier(0.2, 0.9, 0.25, 1);
      will-change: transform;
      cursor: pointer;
    }

    .card-3d.flipped { transform: rotateY(180deg); }

    .face {
      position: absolute;
      inset: 0;
      border-radius: var(--radius);
      overflow: hidden;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      background: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.28);
    }

    .face.back { transform: rotateY(180deg); }

    .face img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
      object-position: center;
      filter: brightness(var(--brightness)) contrast(var(--contrast)) saturate(1.06);
      transform: scale(1.01);
    }

    .empty {
      width: 100%;
      height: 100%;
      background: linear-gradient(145deg, #1b1933, #0f0d1f);
      color: var(--muted);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 14px;
      text-align: center;
      padding: 20px;
    }

    .meta-strip {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--muted);
      padding: 0 4px;
      gap: 8px;
    }

    #syncInfo {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 72%;
      text-align: right;
    }

    .pill-action {
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 999px;
      cursor: pointer;
    }

    .gate {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: linear-gradient(180deg, #141226 0%, #070611 100%);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .gate.open { display: flex; }

    .gate-card {
      width: 100%;
      max-width: 390px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid var(--border);
      border-radius: 26px;
      padding: 26px 22px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      text-align: center;
      backdrop-filter: blur(20px);
    }

    .gate-card h2 { margin: 0; font-size: 20px; }
    .gate-card p { margin: 0; font-size: 13px; color: var(--muted); line-height: 1.45; }

    .zoom-overlay {
      position: fixed;
      inset: 0;
      background: #050508;
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 80;
      padding: 16px;
    }
    .zoom-overlay.open { display: flex; }

    .zoom-box {
      width: min(94vw, 920px);
      aspect-ratio: 1.586 / 1;
      border-radius: 18px;
      overflow: hidden;
      background: #ffffff;
    }
    .zoom-box img { width: 100%; height: 100%; object-fit: contain; filter: brightness(1.24) contrast(1.18); }

    .zoom-close {
      position: fixed;
      top: max(16px, env(safe-area-inset-top));
      right: 16px;
      border: 0;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.18);
      color: #fff;
      font-size: 13px;
      font-weight: 600;
      padding: 10px 14px;
      cursor: pointer;
    }

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.62);
      backdrop-filter: blur(12px);
      display: none;
      align-items: flex-end;
      justify-content: center;
      z-index: 60;
      padding: 14px;
    }
    .backdrop.open { display: flex; }

    .sheet {
      width: 100%;
      max-width: 440px;
      background: #17152b;
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .sheet h3 { margin: 0; font-size: 17px; }

    .btn {
      width: 100%;
      border: 1px solid var(--border);
      background: rgba(255, 255, 255, 0.08);
      color: var(--text);
      border-radius: 14px;
      padding: 13px 14px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }

    .btn.primary { background: var(--accent); border-color: transparent; color: #fff; }

    .connected-bar {
      display: none;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      border-radius: 14px;
      background: rgba(34, 197, 94, 0.14);
      border: 1px solid rgba(34, 197, 94, 0.35);
      color: #bbf7d0;
      font-size: 13px;
      font-weight: 600;
    }
    .connected-bar.active { display: flex; }
    .connected-bar button { border: 0; background: transparent; color: #bbf7d0; text-decoration: underline; font-size: 12px; cursor: pointer; }

    .update-box { display: none; flex-direction: column; gap: 10px; }
    .update-box.open { display: flex; }

    .file-label { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--muted); font-weight: 600; }

    input[type="file"] {
      width: 100%;
      padding: 10px;
      border-radius: 12px;
      border: 1px dashed var(--border);
      background: rgba(255, 255, 255, 0.04);
      color: var(--text);
      font-size: 13px;
    }
  </style>
</head>
<body>
  <section class="gate open" id="loginGate">
    <div class="gate-card">
      <h2>Carteira Saúde</h2>
      <p id="gateSubtitle">Entre com o Google Drive para acessar a pasta <strong>Carteira Saude</strong>.</p>
      <div class="segmented">
        <button id="gate-junior" class="active" onclick="selectOwner('junior')">Junior</button>
        <button id="gate-bruna" onclick="selectOwner('bruna')">Bruna</button>
      </div>
      <button class="btn primary" onclick="loginDrive(true)">Entrar com Google Drive</button>
      <button class="btn" id="offlineEnterBtn" onclick="enterOfflineOnly()" style="display:none;">Continuar offline (cache local)</button>
      <span id="gateStatus" style="font-size:12px;color:var(--muted);min-height:16px;"></span>
    </div>
  </section>

  <div class="app">
    <header class="topbar">
      <div class="segmented" role="tablist">
        <button id="tab-junior" class="active" onclick="selectOwner('junior')">Junior</button>
        <button id="tab-bruna" onclick="selectOwner('bruna')">Bruna</button>
      </div>
      <button class="icon-btn" title="Ampliar para leitura" onclick="openZoom()">⤢</button>
      <button class="icon-btn" title="Gerenciar" onclick="openSheet()">⚙️</button>
    </header>

    <main class="stage-wrap">
      <div class="card-shadow">
        <div class="card-3d" id="card3d" onclick="flipCard()">
          <div class="face front" id="frontFace">
            <div class="empty">Carregando frente…</div>
          </div>
          <div class="face back" id="backFace">
            <div class="empty">Carregando verso…</div>
          </div>
        </div>
      </div>

      <div class="meta-strip">
        <span id="sideInfo">Frente · Toque no cartão para girar</span>
        <span id="syncInfo">Offline pronto</span>
      </div>
    </main>

    <div class="meta-strip">
      <span>Pasta: Carteira Saude</span>
      <button class="pill-action" onclick="openZoom()">Leitura ampliada</button>
    </div>
  </div>

  <div class="zoom-overlay" id="zoomOverlay" onclick="closeZoom()">
    <button class="zoom-close" onclick="closeZoom()">Fechar</button>
    <div class="zoom-box" onclick="event.stopPropagation()">
      <img id="zoomImg" alt="Cartão ampliado" />
    </div>
  </div>

  <div class="backdrop" id="sheetBackdrop" onclick="if(event.target.id==='sheetBackdrop')closeSheet()">
    <div class="sheet">
      <h3 id="sheetTitle">Cartão Junior</h3>

      <button id="driveLoginBtn" class="btn primary" onclick="loginDrive(false)">Entrar com Google Drive</button>

      <div id="driveConnectedBar" class="connected-bar">
        <span id="driveEmailText">Drive conectado</span>
        <button onclick="logoutDrive()">Sair</button>
      </div>

      <button class="btn" onclick="toggleUpdateBox()">Atualizar fotos (frente e verso)</button>

      <div id="updateBox" class="update-box">
        <label class="file-label">
          Frente (salva local + envia ao Drive)
          <input type="file" accept="image/*" onchange="onPickImage('front', this)" />
        </label>
        <label class="file-label">
          Verso (salva local + envia ao Drive)
          <input type="file" accept="image/*" onchange="onPickImage('back', this)" />
        </label>
      </div>

      <button class="btn" onclick="closeSheet()">Fechar</button>
    </div>
  </div>

  <script>
    const GOOGLE_CLIENT_IDS = {
      junior: "391142647284-cvks7pfqkm697q9fgt4ja1imbrue3p16.apps.googleusercontent.com",
      bruna: "391142647284-0nv8ptd18qk3tn80dafb0u58pm3i7hc1.apps.googleusercontent.com"
    };
    const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
    const DRIVE_FOLDER_NAME = "Carteira Saude";

    const sessions = {
      junior: { token: null, email: null, expiresAt: 0, client: null },
      bruna:  { token: null, email: null, expiresAt: 0, client: null }
    };

    const params = new URLSearchParams(window.location.search);
    const paramOwner = (params.get("c") || "").toLowerCase();
    let currentOwner = (paramOwner === "junior" || paramOwner === "bruna")
      ? paramOwner
      : (localStorage.getItem("wallet_owner") === "bruna" ? "bruna" : "junior");

    let flipped = false;
    let activeDriveObjectUrls = { front: null, back: null };
    let renderedUrls = { front: null, back: null };

    const DB_NAME = "WalletHealthDB";
    const STORE_NAME = "cards";

    function openDB() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async function saveLocalBlob(key, blob) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(blob, key);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    }

    async function loadLocalBlob(key) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    }

    function getMeta(owner) {
      try { return JSON.parse(localStorage.getItem(`wallet_meta_${owner}`) || "{}"); }
      catch { return {}; }
    }

    function setMeta(owner, patch) {
      const next = { ...getMeta(owner), ...patch };
      localStorage.setItem(`wallet_meta_${owner}`, JSON.stringify(next));
      return next;
    }

    function labelOwner(owner) { return owner === "bruna" ? "Bruna" : "Junior"; }

    function hasToken(owner) {
      const s = sessions[owner];
      return Boolean(s.token && Date.now() < s.expiresAt - 15000);
    }

    function isOnlineWithDrive(owner) {
      return navigator.onLine && hasToken(owner);
    }

    function setSyncInfo(txt) { document.getElementById("syncInfo").textContent = txt; }
    function setGateStatus(txt) { document.getElementById("gateStatus").textContent = txt; }

    function revokeDriveObjectUrls() {
      for (const side of ["front", "back"]) {
        if (activeDriveObjectUrls[side]) {
          URL.revokeObjectURL(activeDriveObjectUrls[side]);
          activeDriveObjectUrls[side] = null;
        }
      }
    }

    function syncAuthUI() {
      const ok = hasToken(currentOwner);
      document.getElementById("driveLoginBtn").style.display = ok ? "none" : "block";
      document.getElementById("driveConnectedBar").classList.toggle("active", ok);
      if (ok) {
        document.getElementById("driveEmailText").textContent =
          sessions[currentOwner].email || `Drive conectado (${labelOwner(currentOwner)})`;
      }
    }

    async function enterOfflineOnly() {
      document.getElementById("loginGate").classList.remove("open");
      setMeta(currentOwner, { sourceMode: "local" });
      await renderFromLocalStorage();
      setSyncInfo("Offline · Local");
    }

    async function selectOwner(owner) {
      currentOwner = owner === "bruna" ? "bruna" : "junior";
      localStorage.setItem("wallet_owner", currentOwner);
      setMeta(currentOwner, { selectedOwner: currentOwner, lastOpenedAt: new Date().toISOString() });

      for (const id of ["tab-junior", "gate-junior"]) {
        document.getElementById(id).classList.toggle("active", currentOwner === "junior");
      }
      for (const id of ["tab-bruna", "gate-bruna"]) {
        document.getElementById(id).classList.toggle("active", currentOwner === "bruna");
      }

      document.getElementById("sheetTitle").textContent = `Cartão ${labelOwner(currentOwner)}`;
      document.getElementById("gateSubtitle").innerHTML =
        `Entre com o Google Drive de <strong>${labelOwner(currentOwner)}</strong> para acessar a pasta <strong>Carteira Saude</strong>.`;
      document.getElementById("updateBox").classList.remove("open");

      flipped = false;
      document.getElementById("card3d").classList.remove("flipped");
      document.getElementById("sideInfo").textContent = "Frente · Toque no cartão para girar";

      syncAuthUI();

      if (isOnlineWithDrive(currentOwner)) {
        await fetchDriveOnlyAndRender(currentOwner);
      } else {
        await renderFromLocalStorage();
      }
    }

    async function renderFromLocalStorage() {
      revokeDriveObjectUrls();
      const frontBlob = await loadLocalBlob(`${currentOwner}_front`);
      const backBlob = await loadLocalBlob(`${currentOwner}_back`);
      const hasAny = Boolean(frontBlob || backBlob);
      document.getElementById("offlineEnterBtn").style.display = hasAny ? "block" : "none";

      const frontUrl = frontBlob ? URL.createObjectURL(frontBlob) : null;
      const backUrl = backBlob ? URL.createObjectURL(backBlob) : null;

      activeDriveObjectUrls = { front: frontUrl, back: backUrl };
      renderedUrls = { front: frontUrl, back: backUrl };

      document.getElementById("frontFace").innerHTML = frontUrl
        ? `<img src="${frontUrl}" alt="Frente ${labelOwner(currentOwner)}" />`
        : `<div class="empty"><strong>Frente não salva</strong><span>Entre no Drive ou toque em ⚙️</span></div>`;

      document.getElementById("backFace").innerHTML = backUrl
        ? `<img src="${backUrl}" alt="Verso ${labelOwner(currentOwner)}" />`
        : `<div class="empty"><strong>Verso não salvo</strong><span>Entre no Drive ou toque em ⚙️</span></div>`;

      setSyncInfo(hasAny ? "Offline · Local" : "Sem cache local");
    }

    function flipCard() {
      flipped = !flipped;
      document.getElementById("card3d").classList.toggle("flipped", flipped);
      document.getElementById("sideInfo").textContent = flipped
        ? "Verso · Toque no cartão para girar"
        : "Frente · Toque no cartão para girar";
      if (navigator.vibrate) navigator.vibrate(10);
    }

    function openZoom() {
      const src = flipped ? renderedUrls.back : renderedUrls.front;
      if (!src) return;
      document.getElementById("zoomImg").src = src;
      document.getElementById("zoomOverlay").classList.add("open");
    }

    function closeZoom() { document.getElementById("zoomOverlay").classList.remove("open"); }

    function openSheet() {
      syncAuthUI();
      document.getElementById("sheetBackdrop").classList.add("open");
    }

    function closeSheet() {
      document.getElementById("sheetBackdrop").classList.remove("open");
      document.getElementById("updateBox").classList.remove("open");
    }

    function toggleUpdateBox() { document.getElementById("updateBox").classList.toggle("open"); }

    async function fetchEmail(token) {
      try {
        const r = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!r.ok) return null;
        const j = await r.json();
        return j.email || null;
      } catch { return null; }
    }

    function loginDrive(fromGate) {
      if (!window.google?.accounts?.oauth2) {
        setGateStatus("Carregando Google…");
        setSyncInfo("Carregando Google…");
        return;
      }
      const owner = currentOwner;
      const s = sessions[owner];

      if (!s.client) {
        s.client = google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_IDS[owner],
          scope: DRIVE_SCOPE,
          callback: async (resp) => {
            if (resp.error) {
              setGateStatus(`Falha no login: ${resp.error}`);
              setSyncInfo(`Erro Drive: ${resp.error}`);
              return;
            }
            s.token = resp.access_token;
            s.expiresAt = Date.now() + (Number(resp.expires_in || 3600) * 1000);
            s.email = await fetchEmail(s.token);
            syncAuthUI();
            if (fromGate) document.getElementById("loginGate").classList.remove("open");
            setGateStatus("");
            await fetchDriveOnlyAndRender(owner);
          }
        });
      }
      s.client.requestAccessToken({ prompt: "" });
    }

    async function persistCurrentDriveToLocal(owner) {
      const token = sessions[owner].token;
      if (!token) return;
      for (const side of ["front", "back"]) {
        const fileId = await findDriveFile(owner, side, token);
        if (!fileId) continue;
        const blob = await downloadDriveBlob(fileId, token);
        if (blob) {
          await saveLocalBlob(`${owner}_${side}`, blob);
          setMeta(owner, {
            [side === "front" ? "frontFileId" : "backFileId"]: fileId,
            savedLocalOnLogoutAt: new Date().toISOString(),
            sourceMode: "local"
          });
        }
      }
    }

    async function logoutDrive() {
      const owner = currentOwner;
      const s = sessions[owner];

      if (navigator.onLine && hasToken(owner)) {
        setSyncInfo("Salvando para local antes de sair…");
        try {
          await persistCurrentDriveToLocal(owner);
        } catch {}
      }

      if (s.token && window.google?.accounts?.oauth2) {
        google.accounts.oauth2.revoke(s.token, () => {});
      }
      s.token = null;
      s.email = null;
      s.expiresAt = 0;
      syncAuthUI();
      await renderFromLocalStorage();
      setSyncInfo("Salvo local · Offline pronto");
      document.getElementById("loginGate").classList.add("open");
    }

    async function getOrCreateFolder(owner, token) {
      const meta = getMeta(owner);
      if (meta.folderId) return meta.folderId;

      const q = encodeURIComponent(
        `name = '${DRIVE_FOLDER_NAME}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`
      );
      const findRes = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id)&pageSize=1`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (findRes.ok) {
        const found = await findRes.json();
        const foundId = found.files?.[0]?.id;
        if (foundId) {
          setMeta(owner, { folderId: foundId });
          return foundId;
        }
      }

      const createRes = await fetch("https://www.googleapis.com/drive/v3/files?fields=id", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: DRIVE_FOLDER_NAME, mimeType: "application/vnd.google-apps.folder" })
      });
      if (!createRes.ok) throw new Error(`Pasta ${createRes.status}`);
      const created = await createRes.json();
      setMeta(owner, { folderId: created.id });
      return created.id;
    }

    async function findDriveFile(owner, side, token) {
      const name = `cartao_${owner}_${side}.jpg`;
      const meta = getMeta(owner);
      if (meta.folderId) {
        const qFolder = encodeURIComponent(`'${meta.folderId}' in parents and name = '${name}' and trashed = false`);
        const resFolder = await fetch(
          `https://www.googleapis.com/drive/v3/files?q=${qFolder}&fields=files(id,modifiedTime)&orderBy=modifiedTime%20desc&pageSize=1`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (resFolder.ok) {
          const data = await resFolder.json();
          if (data.files?.[0]?.id) return data.files[0].id;
        }
      }
      const qAny = encodeURIComponent(`name = '${name}' and trashed = false`);
      const resAny = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${qAny}&fields=files(id,modifiedTime)&orderBy=modifiedTime%20desc&pageSize=1`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!resAny.ok) return null;
      const dataAny = await resAny.json();
      return dataAny.files?.[0]?.id || null;
    }

    async function downloadDriveBlob(fileId, token) {
      const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) return null;
      return res.blob();
    }

    // Online + logado: usa exclusivamente o Drive para exibir (sem cair em cache local como fonte)
    async function fetchDriveOnlyAndRender(owner) {
      if (!isOnlineWithDrive(owner)) {
        await renderFromLocalStorage();
        return;
      }

      setSyncInfo("Puxando do Drive…");
      const token = sessions[owner].token;
      const nextObjectUrls = { front: null, back: null };
      const nextIds = {};

      try {
        for (const side of ["front", "back"]) {
          const fileId = await findDriveFile(owner, side, token);
          if (!fileId) continue;
          const blob = await downloadDriveBlob(fileId, token);
          if (!blob) continue;
          nextObjectUrls[side] = URL.createObjectURL(blob);
          nextIds[side === "front" ? "frontFileId" : "backFileId"] = fileId;
        }

        revokeDriveObjectUrls();
        activeDriveObjectUrls = nextObjectUrls;
        renderedUrls = nextObjectUrls;

        setMeta(owner, {
          ...nextIds,
          lastDriveSyncAt: new Date().toISOString(),
          sourceMode: "drive"
        });

        document.getElementById("frontFace").innerHTML = nextObjectUrls.front
          ? `<img src="${nextObjectUrls.front}" alt="Frente ${labelOwner(owner)}" />`
          : `<div class="empty"><strong>Frente não encontrada no Drive</strong><span>Envie em ⚙️</span></div>`;

        document.getElementById("backFace").innerHTML = nextObjectUrls.back
          ? `<img src="${nextObjectUrls.back}" alt="Verso ${labelOwner(owner)}" />`
          : `<div class="empty"><strong>Verso não encontrado no Drive</strong><span>Envie em ⚙️</span></div>`;

        setSyncInfo("Online · Somente Drive");
      } catch (err) {
        setSyncInfo(err.message || "Falha ao ler Drive");
      }
    }

    async function upsertDrive(file, side, owner, token) {
      const meta = getMeta(owner);
      const field = side === "front" ? "frontFileId" : "backFileId";
      const fileName = `cartao_${owner}_${side}.jpg`;
      const mime = file.type || "image/jpeg";
      const folderId = await getOrCreateFolder(owner, token);

      async function send(fileId) {
        const metadata = fileId
          ? { name: fileName, mimeType: mime }
          : { name: fileName, mimeType: mime, parents: [folderId] };

        const form = new FormData();
        form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
        form.append("file", file, fileName);

        const url = fileId
          ? `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=multipart&fields=id`
          : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id";

        return fetch(url, {
          method: fileId ? "PATCH" : "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: form
        });
      }

      let res = await send(meta[field]);
      if (!res.ok && meta[field]) {
        setMeta(owner, { [field]: null });
        res = await send(null);
      }
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        const err = new Error(`Drive ${res.status}: ${txt.slice(0, 120) || "falha"}`);
        err.status = res.status;
        throw err;
      }

      const json = await res.json();
      setMeta(owner, { [field]: json.id, updatedAt: new Date().toISOString() });
    }

    async function onPickImage(side, input) {
      const file = input.files?.[0];
      if (!file) return;
      const owner = currentOwner;

      try {
        setSyncInfo("Salvando local…");
        await saveLocalBlob(`${owner}_${side}`, file);
        setMeta(owner, {
          [`${side}SavedAt`]: new Date().toISOString(),
          sourceMode: isOnlineWithDrive(owner) ? "drive" : "local"
        });

        if (!isOnlineWithDrive(owner)) {
          await renderFromLocalStorage();
          setSyncInfo("Salvo local · Offline");
          return;
        }

        setSyncInfo("Enviando p/ Carteira Saude…");
        await upsertDrive(file, side, owner, sessions[owner].token);
        await fetchDriveOnlyAndRender(owner);
        setSyncInfo("Salvo local + Drive ✓");
      } catch (err) {
        if (err.status === 401) {
          sessions[owner].token = null;
          syncAuthUI();
          await renderFromLocalStorage();
          setSyncInfo("Sessão expirada · Local");
          return;
        }
        setSyncInfo(err.message || "Falha no Drive");
      } finally {
        input.value = "";
      }
    }

    window.addEventListener("offline", () => {
      renderFromLocalStorage();
    });

    window.addEventListener("online", () => {
      if (hasToken(currentOwner)) fetchDriveOnlyAndRender(currentOwner);
    });

    async function keepAwake() {
      try {
        if ("wakeLock" in navigator && document.visibilityState === "visible") {
          await navigator.wakeLock.request("screen");
        }
      } catch {}
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") keepAwake();
    });

    keepAwake();
    selectOwner(currentOwner);
  </script>
</body>
</html>
