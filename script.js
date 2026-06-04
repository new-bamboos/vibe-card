(function () {
  const CONTACT = {
    name: "김진영",
    slogan: "시련과 고난 모두 이겨내자!",
    intro: "독서하고 생각하고 기록합니다.",
    email: "kjy_815@naver.com",
    blog: "https://blog.naver.com/real-bird-blog",
  };

  const copyBtn = document.getElementById("copy-btn");
  const toast = document.getElementById("toast");
  const card = document.getElementById("card");
  const avatar = document.getElementById("avatar");

  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function buildContactText() {
    return [
      CONTACT.name,
      CONTACT.slogan,
      CONTACT.intro,
      `이메일: ${CONTACT.email}`,
      `블로그: ${CONTACT.blog}`,
    ].join("\n");
  }

  copyBtn.addEventListener("click", async () => {
    const text = buildContactText();
    try {
      await navigator.clipboard.writeText(text);
      showToast("연락처가 복사되었습니다!");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("연락처가 복사되었습니다!");
    }
  });

  /* 마우스에 따라 캐릭터 눈동자가 살짝 따라옴 */
  document.addEventListener("mousemove", (e) => {
    if (!avatar) return;
    const rect = avatar.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    const pupils = avatar.querySelectorAll(".pupil");
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const ox = clamp(dx * 4, -3, 3);
    const oy = clamp(dy * 3, -2, 2);
    pupils.forEach((p, i) => {
      const baseX = i === 0 ? 61 : 85;
      const baseY = 55;
      p.setAttribute("cx", String(baseX + ox));
      p.setAttribute("cy", String(baseY + oy));
    });
  });

  /* 카드 3D 기울기 (마우스 패럴랙스) */
  if (card && window.matchMedia("(hover: hover)").matches) {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  }
})();
