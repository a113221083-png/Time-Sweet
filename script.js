/* =========================================
   Time-Sweet 時光甜點 - 全站共用原生互動腳本 (script.js)
   嚴格採用 Vanilla DOM API，並加入跨頁元素存在性防呆檢查
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  // 1. 全站必備：手機版頂部導覽列漢堡選單開合
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. 甜點菜單頁 (services.html)：分類標籤即時篩選器
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  if (filterButtons.length > 0 && menuCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        // 切換按鈕 active 高亮狀態
        filterButtons.forEach((item) => item.classList.remove("active"));
        btn.classList.add("active");

        const selectedCategory = btn.dataset.filter;

        menuCards.forEach((card) => {
          if (selectedCategory === "all" || card.dataset.category === selectedCategory) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // 3. 甜點菜單頁 (services.html)：常見問題 FAQ 手風琴摺疊
  const faqQuestions = document.querySelectorAll(".faq-question");

  if (faqQuestions.length > 0) {
    faqQuestions.forEach((question) => {
      question.addEventListener("click", () => {
        const currentItem = question.parentElement;
        currentItem.classList.toggle("active");
      });
    });
  }

  // 4. 客製預約頁 (contact.html)：預約表單驗證與溫馨提交回饋
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");

  if (bookingForm && formFeedback) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault(); // 攔截預設跳轉

      const customerName = document.getElementById("customerName").value.trim();
      const customerPhone = document.getElementById("customerPhone").value.trim();
      const serviceType = document.getElementById("serviceType").value;
      const agreePrivacy = document.getElementById("agreePrivacy").checked;

      if (!customerName || !customerPhone || !serviceType || !agreePrivacy) {
        alert("請完整填寫姓名、聯絡電話、預約項目並勾選同意隱私保護條款喔！");
        return;
      }

      formFeedback.textContent = `✓ 感謝 ${customerName} 的預約！我們已收到您的「${serviceType}」需求，甜點專員將於 24 小時內致電與您確認細節。`;
      formFeedback.classList.add("show");
      bookingForm.reset();
    });
  }
});