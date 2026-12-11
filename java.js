// 1. "Nashr etish" tugmasi bosilganda
const publishBtn = document.getElementById("publishBtn");
if (publishBtn) {
    publishBtn.addEventListener("click", function () {
        alert("Shaklingiz muvaffaqiyatli nashr etildi!");
    });
}

// 2. "Sheet xizmatiga ulash" tugmasi bosilganda
const sheetBtn = document.getElementById("sheetBtn");
if (sheetBtn) {
    sheetBtn.addEventListener("click", function () {
        alert("Jadval (Sheet) xizmati ulandi!");
    });
}

// 3. Savollar muharririda yangi variant va savol qo'shish
const questionsList = document.getElementById("questionsList");
const addQuestionBtn = document.getElementById("addQuestionBtn");

if (questionsList) {
    // Kartochka ichidagi tugmalarni boshqarish
    questionsList.addEventListener("click", function (e) {
        // Yangi variant qo'shish
        if (e.target.classList.contains("addOptionBtn")) {
            const card = e.target.closest(".question-card");
            const optionsList = card.querySelector(".options-list");
            const count = optionsList.children.length + 1;

            const newOption = document.createElement("div");
            newOption.className = "option-item";
            newOption.innerHTML = `
                <span class="radio-circle"></span>
                <input type="text" class="option-input" value="${count}-variant">
            `;
            optionsList.appendChild(newOption);
        }

        // Savolni o'chirish
        if (e.target.classList.contains("deleteBtn")) {
            const wrapper = e.target.closest(".question-wrapper");
            if (questionsList.children.length > 1) {
                wrapper.remove();
            } else {
                alert("Kamida bitta savol qolishi kerak!");
            }
        }
    });
}

// O'ng tarafdagi "+" tugmasi bosilganda yangi savol qo'shish
if (addQuestionBtn && questionsList) {
    addQuestionBtn.addEventListener("click", function () {
        const firstQuestion = questionsList.querySelector(".question-wrapper");
        const clone = firstQuestion.cloneNode(true);
        clone.querySelector(".question-input").value = "Yangi savol";
        questionsList.appendChild(clone);
    });
}

// Yon oyna sahifasida menyudan tashqariga bosilganda bosh sahifaga qaytish
const sidebar = document.querySelector(".sidebar");
if (sidebar) {
    document.addEventListener("click", function (e) {
        // Agar bosilgan joy yon menyuning ichida bo'lmasa
        if (!sidebar.contains(e.target)) {
            window.location.href = "bosh-sahifa.html";
        }
    });
}