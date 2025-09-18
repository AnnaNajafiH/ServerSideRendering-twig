document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const userCards = document.querySelectorAll(".user-card");
    const noResultMsg = document.querySelector(".noResult-message");

    if(!searchInput || userCards.length === 0) return;

    searchInput.addEventListener("input" , () => {
        const query = searchInput.value.trim().toLowerCase();
        let hasVisible = false;

        userCards.forEach((card) => {
            const text = card.innerText.toLowerCase();
            const isMatch = text.includes(query);
            card.style.display = isMatch ? "flex": "none";
            if (isMatch) hasVisible= true;
        });
        
        // Only change noResultMsg display if it exists
        if (noResultMsg) {
            noResultMsg.style.display = hasVisible ? "none" :"block";
        }
    })
})