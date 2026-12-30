(() => {
  "use strict";
  const partners = [
    { name: "1xBet", url: "https://reffpa.com/L?tag=d_1009197m_97c_&site=1009197&ad=97", code: "" },
    { name: "PariPesa", url: "https://combodef.com/L?tag=d_3999826m_45611c_&site=3999826&ad=45611", code: "SCOTIPS" }
  ];
  const style = document.createElement("style");
  style.textContent = `
    .sp-partner-promo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0 24px}
    .sp-partner-card{position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:flex-start;gap:11px;overflow:hidden;min-width:0;padding:19px;border:1px solid rgba(11,145,139,.24);border-radius:18px;background:linear-gradient(125deg,#092f38 0%,#0b5960 58%,#127b78 100%);color:#fff;box-shadow:0 10px 26px rgba(9,47,56,.11)}
    .sp-partner-card:after{content:"";position:absolute;z-index:-1;width:160px;height:160px;right:-65px;top:-90px;border:1px solid rgba(255,255,255,.15);border-radius:50%;box-shadow:0 0 0 20px rgba(255,255,255,.025),0 0 0 40px rgba(255,255,255,.02)}
    .sp-partner-kicker{display:inline-flex;align-items:center;gap:7px;margin:0;color:#a9f3df;font-size:10px;font-weight:850;letter-spacing:.12em;text-transform:uppercase}
    .sp-partner-kicker:before{content:"";width:7px;height:7px;border-radius:50%;background:#f6c85f;box-shadow:0 0 0 4px rgba(246,200,95,.15)}
    .sp-partner-card h3{margin:0;color:#fff;font-size:21px;line-height:1.2;letter-spacing:-.02em}
    .sp-partner-card p{margin:0;color:rgba(255,255,255,.82);font-size:12px;line-height:1.5}
    .sp-partner-card-action{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-top:auto;width:100%}
    .sp-partner-button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:0 17px;border:0;border-radius:999px;background:#f6c85f;color:#172c30!important;font-size:12px;font-weight:900;text-decoration:none!important;white-space:nowrap;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.15);transition:transform .18s ease,filter .18s ease}
    .sp-partner-button:hover{transform:translateY(-2px);filter:brightness(1.04)}
    .sp-partner-button:focus-visible,.sp-partner-code button:focus-visible{outline:3px solid #fff;outline-offset:3px}
    .sp-partner-code{display:flex;align-items:center;gap:8px;padding:6px 9px;border:1px dashed rgba(255,255,255,.38);border-radius:10px;color:#fff;font-size:11px}
    .sp-partner-code strong{font-size:13px;letter-spacing:.08em;color:#f6d77e}
    .sp-partner-code button{padding:3px 6px;border:0;border-radius:5px;background:rgba(255,255,255,.13);color:#fff;font-size:10px;cursor:pointer}
    .sp-partner-disclosure{grid-column:1/-1;margin:0;color:var(--muted,#64748b);font-size:10px;line-height:1.5}
    @media(max-width:620px){.sp-partner-promo{grid-template-columns:1fr;gap:10px}.sp-partner-card{padding:16px}.sp-partner-card-action{align-items:stretch;flex-direction:column}.sp-partner-button{width:100%;box-sizing:border-box}}
    @media(prefers-reduced-motion:reduce){.sp-partner-button{transition:none}}
  `;
  document.head.appendChild(style);
  function mount() {
    if (document.querySelector(".sp-partner-promo")) return;
    const anchor = document.querySelector("main .page-intro, main .hero");
    if (!anchor) return;
    const section = document.createElement("aside");
    section.className = "sp-partner-promo";
    section.setAttribute("aria-label", "Sponsored bookmaker partners");
    section.innerHTML = partners.map((partner, index) => `
      <section class="sp-partner-card" aria-label="${partner.name} sponsored partner">
        <div class="sp-partner-kicker">SportsPredict partner · Sponsored</div>
        <h3>${partner.name}</h3>
        <p>Visit our ${partner.name} partner destination. SportsPredict match insights are independent; betting is optional and outcomes are never guaranteed.</p>
        <div class="sp-partner-card-action">
          <a class="sp-partner-button" href="${partner.url}" target="_blank" rel="sponsored nofollow noopener noreferrer" aria-label="Visit ${partner.name} via SportsPredict affiliate link">Visit ${partner.name} <span aria-hidden="true">↗</span></a>
          ${partner.code ? `<span class="sp-partner-code">Promo code <strong>${partner.code}</strong><button type="button" data-copy-code="${partner.code}" aria-label="Copy PariPesa promo code">Copy</button></span>` : ""}
        </div>
      </section>`).join("") + `
      <p class="sp-partner-disclosure">Affiliate disclosure: SportsPredict may earn a commission if you register through these links. 18+ only. Please gamble responsibly. Promotional offers and codes are subject to each bookmaker's terms and eligibility.</p>`;
    section.addEventListener("click", async event => {
      const button = event.target.closest("[data-copy-code]");
      if (!button) return;
      const code = button.getAttribute("data-copy-code");
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copied";
      } catch (_) {
        button.textContent = code;
      }
    });
    anchor.insertAdjacentElement("afterend", section);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
