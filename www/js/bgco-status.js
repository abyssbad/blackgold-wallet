(function () {
  function showBGCOStatus() {
    let panel = document.getElementById("bgco-network-status");

    if (!panel) {
      panel = document.createElement("section");
      panel.id = "bgco-network-status";
      panel.style.cssText = `
        background:#111;
        border:1px solid #b89545;
        border-radius:14px;
        padding:16px;
        margin:16px;
        color:#f2d27a;
        font-family:Arial,sans-serif;
      `;

      const heading = document.createElement("h3");
      heading.textContent = "BLACK GOLD NETWORK";
      heading.style.color = "#d6ad54";

      const status = document.createElement("p");
      status.id = "bgco-connection-label";
      status.textContent = "Nodo BGCO pendiente de configuración";

      const network = document.createElement("p");
      network.textContent = "Red: BGCO Mainnet";

      const port = document.createElement("p");
      port.textContent = "Puerto P2P: 11865";

      panel.append(heading, status, network, port);

      const target = document.querySelector("main") || document.body;
      target.appendChild(panel);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showBGCOStatus);
  } else {
    showBGCOStatus();
  }
})();
