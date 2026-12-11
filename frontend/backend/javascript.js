document.addEventListener("DOMContentLoaded", () => {
    // 1. Admin avtorizatsiyasini tekshirish
    if (localStorage.getItem("isAdminLoggedIn") !== "true") {
        window.location.replace("./login.html");
        return;
    }

    // 2. DOM elementlarini xavfsiz olish
    const listEl = document.getElementById("itemList");
    const inputEl = document.getElementById("itemInput");
    const addBtn = document.getElementById("addBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    // Agar asosiy ro'yxat elementi HTML da topilmasa, xato bermaslik uchun to'xtatish
    if (!listEl) {
        console.warn("Xatolik: HTML sahifada #itemList elementi topilmadi.");
        return;
    }

    const STORAGE_KEY = "adminItems";
    const DEFAULT_ITEMS = [
        "Chilonzor 2-xonali — $500/oy",
        "Yunusobod 1-xonali — $350/oy"
    ];

    // 3. Ma'lumotlarni localStorage dan o'qish
    function getItems() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw === null) {
                saveItems(DEFAULT_ITEMS);
                return [...DEFAULT_ITEMS];
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [...DEFAULT_ITEMS];
        } catch (err) {
            console.error("adminItems o'qishda xatolik:", err);
            return [...DEFAULT_ITEMS];
        }
    }

    // 4. Ma'lumotlarni localStorage ga saqlash
    function saveItems(items) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (err) {
            console.error("adminItems saqlashda xatolik:", err);
        }
    }

    // 5. Ro'yxatni ekranga chizish
    function renderItems() {
        const items = getItems();
        listEl.innerHTML = "";

        if (items.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.textContent = "Hozircha e'lonlar mavjud emas.";
            emptyLi.style.color = "#6b7280";
            listEl.appendChild(emptyLi);
            return;
        }

        items.forEach((text, index) => {
            const li = document.createElement("li");

            const span = document.createElement("span");
            span.textContent = String(text);

            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "btn-del";
            delBtn.textContent = "O'chirish";
            
            delBtn.addEventListener("click", () => {
                const updated = getItems().filter((_, i) => i !== index);
                saveItems(updated);
                renderItems();
            });

            li.appendChild(span);
            li.appendChild(delBtn);
            listEl.appendChild(li);
        });
    }

    // 6. Yangi element qo'shish hodisasi
    function handleAddItem() {
        if (!inputEl) return;
        const val = inputEl.value.trim();
        if (!val) {
            inputEl.focus();
            return;
        }

        const updated = [...getItems(), val];
        saveItems(updated);
        inputEl.value = "";
        inputEl.focus();
        renderItems();
    }

    if (addBtn && inputEl) {
        addBtn.addEventListener("click", handleAddItem);

        inputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                handleAddItem();
            }
        });
    }

    // 7. Tizimdan chiqish (Logout)
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("isAdminLoggedIn");
            window.location.replace("./login.html");
        });
    }

    // Dastlabki ro'yxatni yuklash
    renderItems();
});