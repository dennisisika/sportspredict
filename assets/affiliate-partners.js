(() => {
  "use strict";
  const PARTNER_URL = "https://reffpa.com/L?tag=d_1009197m_97c_&site=1009197&ad=97";
  const style = document.createElement("style");
  style.textContent = `
    .sp-partner-promo{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;align-items:center;overflow:hidden;margin:18px 0 24px;padding:20px 22px;border:1px solid rgba(11,145,139,.24);border-radius:20px;background:linear-gradient(112deg,#092f38 0%,#0b5960 54%,#127b78 100%);color:#fff;box-shadow:0 12px 30px rgba(9,47,56,.13)}
    .sp-partner-promo:before{content:"";position:absolute;z-index:-1;width:240px;height:240px;right:18%;top:-150px;border:1px solid rgba(255,255,255,.16);border-radius:50%;box-shadow:0 0 0 24px rgba(255,255,255,.035),0 0 0 48px rgba(255,255,255,.025)}
    .sp-partner-copy{min-width:0}.sp-partner-kicker{display:inline-flex;align-items:center;gap:7px;margin:0 0 7px;color:#a9f3df;font-size:11px;font-weight:850;letter-spacing:.13em;text-transform:uppercase}
    .sp-partner-kicker:before{content:"";width:7px;height:7px;border-radius:50%;background:#f6c85f;box-shadow:0 0 0 4px rgba(246,200,95,.15)}
    .sp-partner-promo h3{margin:0 0 6px;color:#fff;font-size:clamp(19px,2.3vw,25px);line-height:1.16;letter-spacing:-.025em}
    .sp-partner-promo p{margin:0;color:rgba(255,255,255,.82);font-size:13px;line-height:1.55;max-width:650px}
    .sp-partner-action{display:flex;flex-direction:column;align-items:center;gap:7px;min-width:155px}
    .sp-partner-button{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 19px;border-radius:999px;background:#f6c85f;color:#172c30!important;font-size:13px;font-weight:900;text-decoration:none!important;white-space:nowrap;box-shadow:0 5px 14px rgba(0,0,0,.15);transition:transform .18s ease,filter .18s ease}
    .sp-partner-button:hover{transform:translateY(-2px);filter:brightness(1.04)}
    .sp-partner-button:focus-visible{outline:3px solid #fff;outline-offset:3px}
    .sp-partner-small{color:rgba(255,255,255,.72);font-size:10px;text-align:center}
    .sp-partner-disclosure{display:block;margin-top:9px;color:rgba(255,255,255,.68);font-size:10px;line-height:1.4}
    @media(max-width:620px){.sp-partner-promo{grid-template-columns:1fr;gap:14px;padding:17px;border-radius:16px}.sp-partner-action{align-items:stretch;min-width:0}.sp-partner-button{width:100%;box-sizing:border-box}.sp-partner-small{text-align:center}}
    @media(prefers-reduced-motion:reduce){.sp-partner-button{transition:none}}
  `;
  document.head.appendChild(style);
  function mount() {
    if (document.querySelector(".sp-partner-promo")) return;
    const anchor = document.querySelector("main .page-intro, main .hero");
    if (!anchor) return;
    const section = document.createElement("aside");
    section.className = "sp-partner-promo";
    section.setAttribute("aria-label", "Sponsored bookmaker partner");
    section.innerHTML = `
      <div class="sp-partner-copy">
        <div class="sp-partner-kicker">SportsPredict partner · Sponsored</div>
        <h3>Ready for the match? Explore the bookmaker</h3>
        <p>Visit our 1xBet partner destination. SportsPredict match insights are independent; betting is optional and outcomes are never guaranteed.</p>
        <small class="sp-partner-disclosure">Affiliate disclosure: SportsPredict may earn a commission if you sign up through this link. 18+ only. Please gamble responsibly.</small>
      </div>
      <div class="sp-partner-action">
        <a class="sp-partner-button" href="${PARTNER_URL}" target="_blank" rel="sponsored nofollow noopener noreferrer" aria-label="Visit 1xBet via SportsPredict affiliate link">Visit partner <span aria-hidden="true">↗</span></a>
        <span class="sp-partner-small">External partner website</span>
      </div>`;
    anchor.insertAdjacentElement("afterend", section);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
