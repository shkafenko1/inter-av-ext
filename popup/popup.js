const currencySelect = document.getElementsById("curr")

getCurrency = async () => {
    const result = await browser.storage.local.get("currency")
    currencySelect.value = result.currency || "USD"
}

setCurrency = async () => {
    const value = currencySelect.value
    await browser.storage.local.set({currency: value})
}

document.addEventListener("DOMContentLoaded", getCurrency)
currencySelect.addEventListener("change", setCurrency)