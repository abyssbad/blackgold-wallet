(function () {
  const capabilities = Object.freeze({
    networkRead: false,
    createAddress: false,
    importWallet: false,
    receiveBGCO: false,
    sendBGCO: false,
    withdrawBGCO: false,
    swapBGCO: false,
    transactionHistory: false
  });

  function isEnabled(feature) {
    return capabilities[feature] === true;
  }

  function requireFeature(feature) {
    if (!isEnabled(feature)) {
      throw new Error(
        "Esta función todavía no está habilitada con la red BGCO real."
      );
    }
    return true;
  }

  window.BGCOCapabilities = Object.freeze({
    status: () => ({ ...capabilities }),
    isEnabled,
    requireFeature
  });
})();
