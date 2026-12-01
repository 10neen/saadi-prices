document.addEventListener("DOMContentLoaded", () => {
    if (window.storeData) {
        const dateBadge = document.getElementById("priceDateBadge");
        if (dateBadge && storeData.updateDate) {
            dateBadge.innerText = `📅 تحديث الأسعار لشهر: ${storeData.updateDate}`;
        }

        const container = document.getElementById("pricesContainer");
        if (container && Array.isArray(storeData.items)) {
            container.innerHTML = "";
            storeData.items.forEach(item => {
                const card = document.createElement("div");
                card.className = "price-card";
                const noteHtml = item.note ? `<span class="item-note">${item.note}</span>` : "";
                card.innerHTML = `
                    <div class="item-info">
                        <span class="item-name">${item.name || ""}</span>
                        ${noteHtml}
                    </div>
                    <div class="item-price">${item.price || ""}</div>
                `;
                container.appendChild(card);
            });
        }
    }
});