// Google Analytics 4 (same ID as the Next.js site); the ID comes from the script tag
window.dataLayer = window.dataLayer || []
function gtag() { dataLayer.push(arguments) }
gtag('js', new Date())
gtag('config', document.currentScript.dataset.id)
