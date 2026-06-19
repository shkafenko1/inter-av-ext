(async function () {
  console.log("AV.BY Currency Converter content script started");

  const result = await browser.storage.local.get("currency");
  const currency = result.currency || "usd";

  const badge = document.createElement("div");
  badge.textContent = `Extension works. Selected currency: ${currency}`;
  badge.style.position = "fixed";
  badge.style.bottom = "16px";
  badge.style.right = "16px";
  badge.style.zIndex = "999999";
  badge.style.padding = "10px 12px";
  badge.style.background = "#111";
  badge.style.color = "#fff";
  badge.style.fontSize = "14px";
  badge.style.borderRadius = "8px";
  badge.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";

  document.body.appendChild(badge);
})();