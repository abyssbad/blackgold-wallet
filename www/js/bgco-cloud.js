(function () {
  "use strict";

  // Se configurará cuando tengamos el servidor remoto.
  const CLOUD_CONFIG = Object.freeze({
    endpoint: "",
    timeout: 15000
  });

  async function request(path) {
    if (!CLOUD_CONFIG.endpoint) {
      throw new Error("Servidor BGCO en la nube todavía no configurado.");
    }

    if (!CLOUD_CONFIG.endpoint.startsWith("https://")) {
      throw new Error("La conexión debe utilizar HTTPS.");
    }

    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      CLOUD_CONFIG.timeout
    );

    try {
      const response = await fetch(
        CLOUD_CONFIG.endpoint.replace(/\/$/, "") + path,
        {
          method: "GET",
          headers: { "Accept": "application/json" },
          signal: controller.signal
        }
      );

      if (!response.ok) {
        throw new Error("Error del servidor: " + response.status);
      }

      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  window.BGCOCloud = Object.freeze({
    isConfigured: () => Boolean(CLOUD_CONFIG.endpoint),
    getStatus: () => request("/api/status"),
    getAddress: (address) => {
      if (!address || typeof address !== "string") {
        throw new Error("Dirección BGCO no válida.");
      }

      return request("/api/address/" + encodeURIComponent(address));
    }
  });
})();
