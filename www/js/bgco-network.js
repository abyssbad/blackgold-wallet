const BGCO_NETWORK = {
  name: "Black Gold Coin",
  symbol: "BGCO",
  network: "mainnet",
  port: 11865,
  addressPrefix: 65,
  scriptPrefix: 15,
  bech32Prefix: "bgco"
};

const BGCO_API = {
  configured: false,
  baseUrl: ""
};

async function bgcoRequest(path) {
  if (!BGCO_API.configured || !BGCO_API.baseUrl) {
    throw new Error("Servicio BGCO todavía no configurado");
  }

  const response = await fetch(
    `${BGCO_API.baseUrl.replace(/\/$/, "")}${path}`,
    { method: "GET", headers: { "Accept": "application/json" } }
  );

  if (!response.ok) {
    throw new Error(`Error de conexión BGCO: ${response.status}`);
  }

  return response.json();
}

async function getBGCONetworkStatus() {
  return bgcoRequest("/api/status");
}

async function getBGCOAddressBalance(address) {
  if (!/^[A-Za-z0-9]{20,100}$/.test(address)) {
    throw new Error("Dirección BGCO no válida");
  }

  return bgcoRequest(`/api/address/${encodeURIComponent(address)}`);
}

window.BGCO = {
  network: BGCO_NETWORK,
  getNetworkStatus: getBGCONetworkStatus,
  getAddressBalance: getBGCOAddressBalance
};
