(() => {
  'use strict';
  if (window.__sportsPredictDockReady) return;
  window.__sportsPredictDockReady = true;
  const home = document.getElementById('live-centre');
  const host = home ? document.querySelector('.live-chat-overlay') : document.body;
  if (!host) return;

  const style = document.createElement('style');
  style.textContent = `
    .sp-dock{display:contents}
    .sp-dock-panel{position:fixed!important;z-index:1300!important;top:0!important;bottom:0!important;width:min(460px,92vw)!important;height:100dvh!important;max-height:100dvh!important;margin:0!important;padding: max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom))!important;display:flex!important;flex-direction:column!important;gap:12px!important;overflow:hidden!important;border-radius:0!important;background:var(--panel,#fff)!important;color:var(--text,#17202a)!important;border:1px solid var(--line,#dce3e8)!important;transition:transform .28s ease,visibility .28s ease!important}
    .sp-dock-live{left:0!important;right:auto!important;transform:translateX(-105%)!important}
    .sp-dock-live.sp-open,.live-chat-overlay>.live-drawer.sp-dock-panel.sp-open,.live-chat-overlay>.live-drawer.sp-dock-live.sp-open{transform:translateX(0)!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important;display:flex!important}
    .sp-dock-chat{right:0!important;left:auto!important;transform:translateX(105%)!important}
    .sp-dock-chat.sp-open,.live-chat-overlay>.chat-panel.sp-dock-panel.sp-open,.live-chat-overlay>.chat-panel.sp-dock-chat.sp-open{transform:translateX(0)!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important;display:flex!important}
    .sp-dock-panel:not(.sp-open){visibility:hidden!important;pointer-events:none!important}\n    .live-chat-overlay>.live-drawer.sp-dock-panel:not(.sp-open),.live-chat-overlay>.chat-panel.sp-dock-panel:not(.sp-open){visibility:hidden!important;pointer-events:none!important}
    .sp-dock-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--line,#ddd)}
    .sp-dock-head h3{margin:0;font-size:1.05rem}
    .sp-dock-close{font-size:1.35rem;min-width:38px;min-height:38px}
    .sp-dock-tools{display:flex;gap:8px;align-items:center}
    .sp-dock-tools select{min-width:0;flex:1}
    .sp-dock-list,.sp-dock-feed{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px}

    .sp-dock-section-title{font-size:.72rem;font-weight:800;letter-spacing:.08em;color:var(--muted,#667);padding:8px 2px 2px}
    .sp-dock-scoreboard{display:grid;grid-auto-rows:max-content;align-content:start;gap:12px}
    .sp-dock-scoreboard-section{display:grid;gap:0}
    .sp-dock-scoreboard-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 5px;color:var(--text,#17202a);font-size:.8rem;font-weight:850;letter-spacing:.04em}
    .sp-dock-scoreboard-heading span{display:grid;place-items:center;min-width:23px;height:22px;padding:0 6px;border-radius:999px;background:var(--surface-2,#edf2f7);color:var(--muted,#667);font-size:.68rem}
    .sp-dock-scoreboard-hint{margin:0 0 7px;color:var(--muted,#667);font-size:.65rem}
    .sp-dock-league{display:flex;align-items:center;gap:10px;min-height:58px;padding:8px 11px;margin-top:8px;border-radius:10px 10px 0 0;background:#062b35;color:#eaf6f8}
    .sp-dock-league-logo{width:42px;height:42px;flex:0 0 42px;object-fit:contain;border-radius:9px;background:#fff;padding:3px}
    .sp-dock-league-fallback{display:grid;place-items:center;font-size:1.45rem;line-height:1}
    .sp-dock-league-copy{display:grid;gap:3px;min-width:0}
    .sp-dock-league-name{font-size:.83rem;font-weight:850;letter-spacing:.02em}
    .sp-dock-league-country{display:flex;align-items:center;gap:7px;color:#c1d4d9;font-size:.67rem;font-weight:750;text-transform:uppercase}
    .sp-dock-league-flag{font-size:1rem;line-height:1}
    .sp-dock-match{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(48px,auto) 26px;grid-template-rows:repeat(2,minmax(24px,auto));align-items:center;column-gap:10px;row-gap:5px;padding:9px 10px;border:0;border-bottom:1px solid rgba(145,164,184,.16);border-radius:0;background:#020d12;color:#e6edf5}
    .sp-dock-match:last-child{border-radius:0 0 9px 9px}
    .sp-dock-match-teams{display:contents}
    .sp-dock-team-row{display:contents}
    .sp-dock-team{display:flex;align-items:center;gap:8px;min-width:0;width:100%;overflow:hidden;white-space:nowrap}
    .sp-dock-team img{width:22px;height:22px;flex:0 0 22px;object-fit:contain;display:block}
    .sp-dock-team-name{min-width:0;flex:1 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.8rem;font-weight:600}
    .sp-dock-match-centre{grid-column:2;grid-row:1/3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:48px;color:#e11d55;font-size:.67rem;font-weight:850;white-space:nowrap}
    .sp-dock-match-status,.sp-dock-match-minute{font-size:.67rem;font-weight:850}
    .sp-dock-match-scores{display:contents}
    .sp-dock-score{display:block;grid-column:3;text-align:right;min-width:24px;color:#e11d55;font-size:.85rem;font-weight:900;font-variant-numeric:tabular-nums}
    .sp-dock-team-row:first-child .sp-dock-team{grid-column:1;grid-row:1}
    .sp-dock-team-row:last-child .sp-dock-team{grid-column:1;grid-row:2}
    .sp-dock-team-row:first-child .sp-dock-score{grid-row:1}
    .sp-dock-team-row:last-child .sp-dock-score{grid-row:2}
    .sp-dock-match.is-finished .sp-dock-match-centre,.sp-dock-match.is-finished .sp-dock-score{color:var(--muted,#94a3b8)}
    @media(max-width:520px){.sp-dock-match{grid-template-columns:minmax(0,1fr) minmax(42px,auto) 22px;column-gap:7px;row-gap:5px;padding:9px 8px}.sp-dock-team img{width:21px;height:21px;flex-basis:21px}.sp-dock-team-name{font-size:.76rem}.sp-dock-match-centre{min-width:42px;font-size:.68rem}}
    .sp-dock-goal{grid-column:1/-1;display:flex;align-items:center;gap:7px;margin-top:5px;padding:5px 8px;border:1px solid rgba(239,68,68,.58);border-radius:7px;background:linear-gradient(100deg,rgba(239,68,68,.2),rgba(239,68,68,.06));color:#ff9a9a;font-size:.69rem;font-weight:900;letter-spacing:.04em;animation:sp-goal-in .35s ease-out both}
    .sp-dock-score.has-scored{animation:sp-score-bounce .9s cubic-bezier(.2,.8,.2,1) both}
  .sp-dock-team-row.is-scoring{animation:sp-team-flash 1.15s ease-out both;border-radius:6px}
  .sp-dock-team .sp-dock-red-card{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;margin-left:4px;min-width:17px;height:18px;padding:0 4px;border-radius:4px;background:#dc2626;color:#fff;font-size:.68rem;font-weight:950;line-height:1}
  .sp-dock-team .sp-dock-goal-badge{display:inline-flex;align-items:center;gap:3px;flex:0 0 auto;margin-left:4px;padding:2px 6px;border-radius:999px;background:rgba(239,68,68,.15);border:1px solid rgba(239,68,68,.5);color:#ff7777;font-size:.62rem;font-weight:900;animation:sp-goal-banner-in .32s ease-out both}
  .sp-dock-team-row.is-scoring .sp-dock-team-name{color:#ff9a9a}
  .sp-dock-goal{transform-origin:left center;animation:sp-goal-banner-in .32s cubic-bezier(.2,.8,.2,1) both}
  @keyframes sp-score-bounce{0%{transform:scale(1);color:#e11d55;text-shadow:none}28%{transform:scale(1.5);color:#fff;text-shadow:0 0 16px rgba(239,68,68,.9)}58%{transform:scale(.92);color:#ff7777}100%{transform:scale(1);color:#e11d55;text-shadow:none}}
  @keyframes sp-team-flash{0%{background:rgba(239,68,68,0)}24%{background:rgba(239,68,68,.2);box-shadow:inset 3px 0 #ef4444}100%{background:rgba(239,68,68,0);box-shadow:inset 0 0 transparent}}
  @keyframes sp-goal-banner-in{0%{opacity:0;transform:translateY(-7px) scale(.98)}65%{opacity:1;transform:translateY(1px) scale(1.01)}100%{opacity:1;transform:translateY(0) scale(1)}}
  @media(prefers-reduced-motion:reduce){.sp-dock-score.has-scored,.sp-dock-team-row.is-scoring,.sp-dock-goal{animation:none}}
    @media(max-width:520px){.sp-dock-match{grid-template-columns:minmax(0,1fr) auto 20px;gap:7px;padding:9px 8px}.sp-dock-team img{width:21px;height:21px;flex-basis:21px}.sp-dock-team-name{font-size:.76rem}.sp-dock-match-centre{min-width:35px;font-size:.68rem}.sp-dock-match-scores{font-size:.82rem}.sp-dock-league{min-height:54px}}
    .sp-dock-empty{padding:9px 2px;color:var(--muted,#667);font-size:.7rem}
    @keyframes sp-score-pop{0%{transform:scale(1);color:var(--text)}35%{transform:scale(1.35);color:#ff6b6b;text-shadow:0 0 16px rgba(239,68,68,.6)}100%{transform:scale(1);color:#ef4444}}
    @keyframes sp-goal-in{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}
    @media(max-width:520px){.sp-dock-match-row{font-size:.72rem;gap:4px}.sp-dock-score{font-size:.86rem}.sp-dock-team{gap:4px}.sp-dock-team img{width:clamp(16px,5vw,20px);height:clamp(16px,5vw,20px);flex-basis:clamp(16px,5vw,20px)}}
    @media(prefers-reduced-motion:reduce){.sp-dock-live-indicator:before,.sp-dock-score.has-scored,.sp-dock-goal{animation:none}}

    .sp-dock-live-indicator{display:inline-flex;align-items:center;gap:5px;color:#dc2626;font-weight:800}.sp-dock-live-indicator:before{content:'';width:7px;height:7px;border-radius:50%;background:#ef4444;box-shadow:0 0 0 3px rgba(239,68,68,.13);animation:sp-live-pulse 1.2s infinite}.sp-dock-goal{margin-top:7px;padding:6px 8px;border-radius:8px;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.4);color:#dc2626;font-size:.76rem;font-weight:800;animation:sp-goal-in .25s ease-out}@keyframes sp-live-pulse{50%{opacity:.35}}@keyframes sp-goal-in{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:translateY(0)}}
    .sp-dock-team{display:flex;align-items:center;gap:6px;min-width:0}.sp-dock-team img{width:20px;height:20px;object-fit:contain;flex:0 0 20px}.sp-dock-match,.sp-dock-message{padding:10px;border:1px solid var(--line,#ddd);border-radius:11px;background:var(--surface-2,var(--panel,#fff))}
    .sp-dock-match small,.sp-dock-message small{display:block;color:var(--muted,#667);font-size:.72rem;margin-bottom:5px}
    .sp-dock-teams{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;font-size:.82rem;font-weight:700}
    .sp-dock-teams span:last-child{text-align:right}
    .sp-dock-score{font-variant-numeric:tabular-nums;white-space:nowrap}
    .sp-dock-empty{padding:14px;color:var(--muted,#667);font-size:.85rem}
    .sp-dock-form{display:grid;gap:8px}
    .sp-dock-form input,.sp-dock-form textarea{width:100%;box-sizing:border-box}
    .sp-dock-form textarea{min-height:68px;resize:vertical}
    .sp-dock-status{font-size:.75rem;color:var(--muted,#667)}
    .sp-dock-launcher{position:fixed!important;z-index:1400!important;bottom:max(14px,env(safe-area-inset-bottom))!important;top:auto!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:48px!important;padding:8px 13px!important;max-width:46vw!important;border-radius:14px!important;box-shadow:0 8px 24px rgba(0,0,0,.22)!important}
    .sp-dock-live-btn{left:max(12px,env(safe-area-inset-left))!important;right:auto!important}
    /* Override the homepage's more-specific mobile rule that hid the live launcher. */
    #live-launcher.sp-dock-launcher,#live-launcher.sp-dock-launcher[hidden]{display:flex!important;visibility:visible!important;pointer-events:auto!important;position:fixed!important;z-index:1600!important;left:max(12px,env(safe-area-inset-left))!important;right:auto!important;bottom:max(14px,env(safe-area-inset-bottom))!important;transform:none!important}
    .content-grid>.live-chat-overlay>.live-drawer.sp-dock-panel{position:fixed!important;inset:0 auto 0 0!important;left:0!important;right:auto!important;width:min(460px,92vw)!important;height:100dvh!important;max-height:100dvh!important;z-index:1700!important;transform:translateX(-105%)!important;border-radius:0!important;overflow:hidden!important}\n    .content-grid>.live-chat-overlay>.live-drawer.sp-dock-panel.sp-open{transform:translateX(0)!important;visibility:visible!important;pointer-events:auto!important}\n    .content-grid>.live-chat-overlay>.live-drawer.sp-dock-panel #live-close{display:inline-flex!important;visibility:visible!important;pointer-events:auto!important;position:relative!important;z-index:1800!important;align-items:center!important;justify-content:center!important;min-width:42px!important;min-height:42px!important;opacity:1!important}\n    .content-grid>.live-chat-overlay>.live-drawer.sp-dock-panel #live-expand{display:none!important}
    .sp-dock-chat-btn{right:max(12px,env(safe-area-inset-right))!important;left:auto!important}
    .sp-dock-launcher[hidden]{display:flex!important;visibility:visible!important}
    @media(max-width:480px){.sp-dock-launcher{min-height:44px!important;padding:7px 10px!important;font-size:.72rem!important}.sp-dock-panel{width:100vw!important}}
  `;
  document.head.appendChild(style);

  const existing = !!home;
  let livePanel, chatPanel, liveButton, chatButton, liveList, chatFeed, chatForm, chatStatus, chatClient;
  const el = (tag, cls, text) => { const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text; return n; };
  if (existing) {
    livePanel=home; chatPanel=document.getElementById('community');
    liveButton=document.getElementById('live-launcher'); chatButton=document.getElementById('chat-launcher');
    liveList=document.getElementById('match-list'); chatFeed=document.getElementById('chat-feed');
    chatForm=document.getElementById('chat-form'); chatStatus=document.getElementById('chat-status');
    livePanel.classList.add('sp-dock-panel','sp-dock-live');
    liveList?.classList.add('sp-dock-list');
    livePanel.querySelector('.live-tools')?.classList.add('sp-dock-tools');
    livePanel.querySelector('#refresh-button')?.addEventListener('click',loadLive);
    const homeBadge=livePanel.querySelector('#data-badge');
    if(homeBadge)homeBadge.textContent='SHARED LIVE FEED';
    const homeNote=livePanel.querySelector('#refresh-note');
    if(homeNote)homeNote.hidden=true;
    if(chatPanel) chatPanel.classList.add('sp-dock-panel','sp-dock-chat');
    if(liveButton) liveButton.classList.add('sp-dock-launcher','sp-dock-live-btn');
    if(chatButton) chatButton.classList.add('sp-dock-launcher','sp-dock-chat-btn');
  } else {
    const dock=el('div','sp-dock'); host.appendChild(dock);
    livePanel=el('aside','sp-dock-panel sp-dock-live panel'); livePanel.id='sp-live-panel';
    const lh=el('div','live-heading');
    const title=el('div','');
    const titleLine=el('div','live-title');titleLine.append(el('span','live-dot'),el('h3','','Live Matches'));
    title.append(titleLine,el('span','live-drawer-subtitle','Live scores and match updates'));
    const lc=el('button','sp-dock-close chat-toggle','×');lc.type='button';lc.setAttribute('aria-label','Close live matches');
    lh.append(title,lc);
    const tools=el('div','live-tools');const refresh=el('button','','Refresh');refresh.type='button';tools.append(refresh);
    liveList=el('div','sp-dock-list'); livePanel.append(lh,tools,liveList);
    chatPanel=el('aside','sp-dock-panel sp-dock-chat panel');chatPanel.id='sp-chat-panel';
    const ch=el('div','sp-dock-head');ch.append(el('h3','','Community Chat'));
    const cc=el('button','sp-dock-close','×');cc.type='button';cc.setAttribute('aria-label','Close community chat');ch.append(cc);
    chatFeed=el('div','sp-dock-feed');chatStatus=el('div','sp-dock-status','Connecting to community chat…');
    chatForm=el('form','sp-dock-form');chatForm.innerHTML='<input name="nickname" maxlength="20" minlength="2" placeholder="Choose a nickname" required><textarea name="body" maxlength="300" placeholder="Share your football thoughts…" required></textarea><button type="submit">Send message</button>';
    chatPanel.append(ch,chatFeed,chatForm,chatStatus);dock.append(livePanel,chatPanel);
    liveButton=el('button','sp-dock-launcher sp-dock-live-btn','⚽ Live Scores');liveButton.type='button';liveButton.setAttribute('aria-controls',livePanel.id);
    chatButton=el('button','sp-dock-launcher sp-dock-chat-btn','▤ Community Chat');chatButton.type='button';chatButton.setAttribute('aria-controls',chatPanel.id);
    dock.append(liveButton,chatButton);
    refresh.addEventListener('click',loadLive);
    lc.addEventListener('click',()=>close(livePanel,liveButton));cc.addEventListener('click',()=>close(chatPanel,chatButton));
  }

  function close(panel,button){panel.classList.remove('sp-open','is-open');panel.classList.add('is-closed');panel.setAttribute('aria-hidden','true');panel.style.setProperty('transform',panel===livePanel?'translateX(-105%)':'translateX(105%)','important');panel.style.setProperty('visibility','hidden','important');panel.style.setProperty('pointer-events','none','important');button.hidden=false;button.style.setProperty('display','flex','important');button.setAttribute('aria-expanded','false')}
  function open(panel,button,other,otherButton){
    if(panel.classList.contains('sp-open')){close(panel,button);return;}
    close(other,otherButton);panel.classList.remove('is-closed');panel.classList.add('sp-open','is-open');panel.setAttribute('aria-hidden','false');panel.style.setProperty('display','flex','important');panel.style.setProperty('visibility','visible','important');panel.style.setProperty('pointer-events','auto','important');panel.style.setProperty('transform','translateX(0)','important');panel.style.setProperty('z-index','1500','important');button.hidden=false;button.style.setProperty('display','flex','important');button.setAttribute('aria-expanded','true');
  }
  function bindButton(button,panel,other,otherButton){
    if(!button||!panel)return;
    button.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();open(panel,button,other,otherButton)},true);
  }
  if(chatPanel && livePanel && liveButton && chatButton){
    // Document-level capture is the final fallback: it runs before page-level
    // handlers and survives legacy homepage listeners and mobile layout rules.
    document.addEventListener('click', function(event){
      const target = event.target && event.target.closest ? event.target : null;
      if(!target) return;
      const closeControl = target.closest('#live-close');
      if(closeControl && livePanel.contains(closeControl)){
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        close(livePanel,liveButton);
        return;
      }
      const launcher = target.closest('#live-launcher');
      if(!launcher) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const isOpen = livePanel.classList.contains('sp-open');
      if(isOpen){ close(livePanel,liveButton); return; }
      close(chatPanel,chatButton);
      livePanel.classList.remove('is-closed');
      livePanel.classList.add('sp-open','is-open');
      livePanel.setAttribute('aria-hidden','false');
      livePanel.style.setProperty('display','flex','important');
      livePanel.style.setProperty('position','fixed','important');
      livePanel.style.setProperty('inset','0 auto 0 0','important');
      livePanel.style.setProperty('width','min(460px,100vw)','important');
      livePanel.style.setProperty('height','100dvh','important');
      livePanel.style.setProperty('transform','translateX(0)','important');
      livePanel.style.setProperty('visibility','visible','important');
      livePanel.style.setProperty('pointer-events','auto','important');
      livePanel.style.setProperty('z-index','1700','important');
      liveButton.hidden=false;
      liveButton.style.setProperty('display','flex','important');
      liveButton.setAttribute('aria-expanded','true');
    }, true);
    bindButton(liveButton,livePanel,chatPanel,chatButton);bindButton(chatButton,chatPanel,livePanel,liveButton);
    const chatClose=document.getElementById('chat-toggle');
    const liveClose=document.getElementById('live-close');
    if(chatClose)chatClose.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();close(chatPanel,chatButton)},true);
    if(liveClose)liveClose.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();close(livePanel,liveButton)},true);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){close(livePanel,liveButton);close(chatPanel,chatButton)}});
    // Normalise initial state and prevent hidden legacy drawer classes from blocking opening.
    close(livePanel,liveButton);close(chatPanel,chatButton);
  }

  let currentLiveEvents=[];
  let currentFeedStamp='';
  const previousLiveScores=new Map();
  const activeGoalAlerts=new Map();
  function liveSection(ev){
    const status=String(ev.status||ev.status_short||ev.state||'').trim().toUpperCase().replace(/[^A-Z]/g,'');
    if(status.startsWith('FT')||status.includes('FINISHED')||status.includes('FULLTIME')||status.includes('AFTEREXTRATIME')||status.includes('PENALT')||status.includes('ENDED')||status.includes('COMPLETE'))return 'finished';
    if(['LIVE','INPROGRESS','INPLAY','1H','HT','2H','ET','AET','P','PEN','BREAK','PAUSED'].includes(status)||ev.current_minute!=null||ev.minute!=null)return 'live';
    return 'other';
  }
  function displayStatus(ev){
    const status=String(ev.status||ev.status_short||'LIVE').toUpperCase().replace(/[^A-Z]/g,'');
    const labels={LIVE:'LIVE',INPROGRESS:'IN PROGRESS',INPLAY:'IN PLAY',H:'HALF-TIME','1H':'FIRST HALF',HT:'HALF-TIME','2H':'SECOND HALF',ET:'EXTRA TIME',AET:'AFTER EXTRA TIME',PEN:'PENALTY SHOOTOUT',P:'PENALTY SHOOTOUT',BREAK:'MATCH BREAK',PAUSED:'PAUSED'};
    const minute=ev.current_minute??ev.minute??'';
    if(['LIVE','INPROGRESS','INPLAY'].includes(status)&&minute!==''){
      const n=parseInt(String(minute).replace(/[^0-9]/g,''),10);
      if(Number.isFinite(n)&&n>0)return n<=45?'FIRST HALF':'SECOND HALF';
    }
    return labels[status]||String(ev.status||ev.status_short||'LIVE').replace(/_/g,' ');
  }
  function teamData(ev,side){
    const raw=ev[side+'_team']||ev[side]||ev[side+'_team_name']||'';
    const name=typeof raw==='string'?raw:(raw.name||raw.team_name||raw.short_name||side);
    const keys=['logo_url','logo','image_url','image','badge','crest','team_logo','logoUrl'];
    let logo=typeof raw==='string'&&/^https?:\/\//i.test(raw)?raw:'';
    if(raw&&typeof raw==='object')for(const key of keys){const value=raw[key];if(typeof value==='string'&&/^https?:\/\//i.test(value)){logo=value;break;}if(value&&typeof value==='object'){const nested=value.url||value.src||value.original||value.large||value.medium;if(typeof nested==='string'&&/^https?:\/\//i.test(nested)){logo=nested;break;}}}
    logo=logo||ev[side+'_logo']||ev[side+'_team_logo']||'';
    const id=(raw&&typeof raw==='object'&&(raw.provider_id||raw.bsd_id||raw.external_id||raw.api_id))||ev[side+'_team_id']||ev[side+'_id'];
    if(!logo&&id&&/^\d+$/.test(String(id)))logo='https://sports.bzzoiro.com/img/team/'+encodeURIComponent(String(id))+'/?bg=transparent';
    return {name:String(name||side).trim(),logo};
  }
  function teamNode(ev,side){
    const team=teamData(ev,side),node=el('div','sp-dock-team '+side);
    if(team.logo){const img=document.createElement('img');img.src=team.logo;img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>img.remove();node.append(img);}
    node.append(el('span','sp-dock-team-name',team.name));
    return node;
  }
  function countryCode(country){
    const names={England:'GB',Scotland:'GB',Wales:'GB',Northern_Ireland:'GB',Spain:'ES',Italy:'IT',Germany:'DE',France:'FR',Portugal:'PT',Nigeria:'NG',Qatar:'QA',Saudi_Arabia:'SA',Kenya:'KE',Netherlands:'NL',Belgium:'BE',Turkey:'TR',Greece:'GR',Brazil:'BR',Argentina:'AR',Egypt:'EG',Morocco:'MA',South_Africa:'ZA',United_States:'US',USA:'US',Japan:'JP',Australia:'AU'};
    const key=String(country||'').replace(/ /g,'_');
    return names[key]||(/^[A-Z]{2}$/.test(key)?key:'');
  }
  function flagFor(country){
    const code=countryCode(country);
    return code?String.fromCodePoint(...[...code].map(ch=>127397+ch.charCodeAt(0))):'🌍';
  }
  function eventKey(ev){return String(ev.id??ev.event_id??(teamData(ev,'home').name+'-'+teamData(ev,'away').name));}
  function renderLive(){
    const filter=livePanel.querySelector('.sp-dock-tools select')?.value||'all';
    const events=currentLiveEvents.filter(ev=>liveSection(ev)!=='other'&&(filter==='all'||String(ev.league_name||ev.league||'Football')===filter));
    liveList.replaceChildren();
    const scoreboard=el('div','sp-dock-scoreboard');
    ['live','finished'].forEach(section=>{
      const sectionEvents=events.filter(ev=>liveSection(ev)===section);
      const wrap=el('section','sp-dock-scoreboard-section');
      const heading=el('h4','sp-dock-scoreboard-heading',section==='live'?'LIVE GAMES':'FINISHED');
      heading.append(el('span','',String(sectionEvents.length)));
      wrap.append(heading,el('p','sp-dock-scoreboard-hint',section==='live'?'Happening now':'Full-time results'));
      if(!sectionEvents.length)wrap.append(el('p','sp-dock-empty',section==='live'?'No matches are live right now.':'No finished matches yet.'));
      const leagues=new Map();
      sectionEvents.forEach(ev=>{
        const name=String(ev.league_name||ev.league||'Other competitions');
        if(!leagues.has(name))leagues.set(name,[]);
        leagues.get(name).push(ev);
      });
      [...leagues.entries()].sort((a,b)=>a[0].localeCompare(b[0])).forEach(([leagueName,leagueEvents])=>{
        const first=leagueEvents[0];
        const leagueText=leagueName.toLowerCase();
        const country=first.country_name||first.country||first.league_country||first.country_name_en||
          (leagueText.includes('nigeria')?'Nigeria':leagueText.includes('qatar')?'Qatar':leagueText.includes('saudi')?'Saudi Arabia':leagueText.includes('premier league')||leagueText.includes('championship')||leagueText.includes('national league')?'England':leagueText.includes('la liga')?'Spain':leagueText.includes('serie a')?'Italy':leagueText.includes('bundesliga')?'Germany':leagueText.includes('ligue 1')?'France':'');
        const leagueLogo=first.league_logo||first.league_image||first.competition_logo||first.league?.logo||first.competition?.logo||'';
        const leagueHead=el('div','sp-dock-league');
        const logoFallback=el('span','sp-dock-league-logo sp-dock-league-fallback',flagFor(country));
        if(leagueLogo){const img=document.createElement('img');img.className='sp-dock-league-logo';img.src=leagueLogo;img.alt='';img.loading='lazy';img.onerror=()=>{img.replaceWith(logoFallback);};leagueHead.append(img);}
        else leagueHead.append(logoFallback);
        const copy=el('div','sp-dock-league-copy');
        copy.append(el('strong','sp-dock-league-name',leagueName));
        const countryLine=el('div','sp-dock-league-country');
        countryLine.append(el('span','sp-dock-league-flag',flagFor(country)),el('span','',String(country||'Football').replace(/_/g,' ')));
        copy.append(countryLine);leagueHead.append(copy);wrap.append(leagueHead);
        leagueEvents.sort((a,b)=>new Date(a.event_date||a.kickoff||0)-new Date(b.event_date||b.kickoff||0));
        leagueEvents.forEach(ev=>{
          const key=eventKey(ev),card=el('article','sp-dock-match'+(section==='finished'?' is-finished':''));
          const home=teamData(ev,'home'),away=teamData(ev,'away');
          const teams=el('div','sp-dock-match-teams');
          const homeRow=el('div','sp-dock-team-row'),awayRow=el('div','sp-dock-team-row');
          const homeNode=teamNode(ev,'home'),awayNode=teamNode(ev,'away');
          homeRow.append(homeNode);awayRow.append(awayNode);
          teams.append(homeRow,awayRow);
          const centre=el('div','sp-dock-match-centre');
          const minute=ev.current_minute??ev.minute??'';
          centre.append(el('span','sp-dock-match-status',section==='finished'?'FT':displayStatus(ev)));
          if(section==='live'&&minute!=='')centre.append(el('span','sp-dock-match-minute',String(minute).replace(/[′']/g,'')+'′'));
          const scores=el('div','sp-dock-match-scores');
          const numeric=ev.home_score!=null&&ev.away_score!=null?[Number(ev.home_score),Number(ev.away_score)]:null;
          const previous=previousLiveScores.get(key);
          const homeScored=section==='live'&&numeric&&previous&&numeric[0]>previous[0];
          const awayScored=section==='live'&&numeric&&previous&&numeric[1]>previous[1];
          const homeScore=el('span','sp-dock-score'+(homeScored?' has-scored':''),String(ev.home_score??'—'));
          const awayScore=el('span','sp-dock-score'+(awayScored?' has-scored':''),String(ev.away_score??'—'));
          homeRow.append(homeScore);awayRow.append(awayScore);
          const cardCount=side=>{
            const direct=Number(ev[side+'_red_cards']??ev[side+'_red_card_count']??ev[side+'_red_card']??0);
            const list=ev.commentary||ev.events||ev.incidents||ev.match_events||[];
            const fromEvents=Array.isArray(list)?list.filter(item=>{
              const kind=String(item.category||item.type||item.event_type||item.description||'').toLowerCase();
              if(!(kind.includes('red card')||kind.includes('red-card')||kind.includes('second yellow')||kind.includes('sent off')))return false;
              const id=item.team_id??item.team?.id,name=String(item.team_name||item.team?.name||'').toLowerCase(),team=side==='home'?home:away;
              return id!=null?String(id)===String(ev[side+'_team_id']):name===team.name.toLowerCase();
            }).length:0;
            return Math.max(Number.isFinite(direct)?direct:0,fromEvents);
          };
          const addBadges=(node,side)=>{
            if(section==='live'&&((side==='home'&&homeScored)||(side==='away'&&awayScored)))node.append(el('span','sp-dock-goal-badge','⚽ GOAL'));
            const count=cardCount(side);if(count>0){const badge=el('span','sp-dock-red-card',String(count));badge.title=count+' red card'+(count===1?'':'s');node.append(badge);}
          };
          addBadges(homeNode,'home');addBadges(awayNode,'away');
          if(homeScored)homeRow.classList.add('is-scoring');
          if(awayScored)awayRow.classList.add('is-scoring');
          card.append(centre,teams);
          const scored=Boolean(homeScored||awayScored);
          if(scored){
            const scorer=homeScored?home.name:away.name,side=homeScored?'home':'away';
            const alert={team:scorer,side,expires:Date.now()+10000};
            activeGoalAlerts.set(key,alert);
            window.setTimeout(()=>{if(activeGoalAlerts.get(key)===alert){activeGoalAlerts.delete(key);renderLive();}},10000);
          }else{
            const alert=activeGoalAlerts.get(key);
            if(section==='live'&&alert&&alert.expires>Date.now()){
              const node=teams.children[alert.side==='home'?0:1];
              if(node&&!node.querySelector('.sp-dock-goal-badge'))node.append(el('span','sp-dock-goal-badge','⚽ GOAL'));
            }
          }
          if(numeric)previousLiveScores.set(key,numeric);
          wrap.append(card);
        });
      });
      scoreboard.append(wrap);
    });
    liveList.append(scoreboard);
    if(currentFeedStamp)liveList.append(el('div','sp-dock-empty',currentFeedStamp));
  }
  async function loadLive(){
    if(!liveList)return;
    liveList.replaceChildren(el('div','sp-dock-empty','Loading live scores…'));
    try{
      const response=await fetch('data/live.json?cache='+Date.now(),{cache:'no-store'});
      if(!response.ok)throw new Error('Live data unavailable (HTTP '+response.status+')');
      const data=await response.json();
      const feed=data?.provider_data?.events||data?.events||data?.results||[];
      currentLiveEvents=Array.isArray(feed)?feed:[];
      const select=livePanel.querySelector('.sp-dock-tools select');
      if(select){
        const leagues=[...new Set(currentLiveEvents.filter(ev=>liveSection(ev)!=='other').map(ev=>String(ev.league_name||ev.league||'Football')))].sort();
        const previous=select.value||'all';
        select.replaceChildren(new Option('All leagues','all'),...leagues.map(name=>new Option(name,name)));
        select.value=leagues.includes(previous)?previous:'all';
      }
      const stamp=data.fetched_at?new Date(data.fetched_at).toLocaleTimeString('en-KE',{timeZone:'Africa/Nairobi',hour:'2-digit',minute:'2-digit'}):'not available';
      currentFeedStamp=currentLiveEvents.filter(ev=>liveSection(ev)!=='other').length+' games · Feed updated '+stamp+' EAT';
      renderLive();
    }catch(err){liveList.replaceChildren(el('div','sp-dock-empty',err.message+' — try Refresh shortly.'))}
  }
  loadLive();
  window.setInterval(loadLive,60000);

  async function initChat(){
    if(!chatFeed||!chatForm)return;
    try{
      const cfgRes=await fetch('data/supabase-public-config.json?cache='+Date.now(),{cache:'no-store'});
      if(!cfgRes.ok)throw new Error('Chat configuration unavailable');
      const cfg=await cfgRes.json();
      const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      chatClient=createClient(cfg.url,cfg.publishable_key);
      const {data,error}=await chatClient.from('chat_messages').select('id,nickname,body,created_at').order('created_at',{ascending:false}).limit(50);
      if(error)throw error;
      chatFeed.replaceChildren();
      (data||[]).reverse().forEach(addMessage);
      chatClient.channel('sportspredict-community').on('postgres_changes',{event:'INSERT',schema:'public',table:'chat_messages'},p=>addMessage(p.new)).subscribe();
      chatStatus.textContent='Connected. Keep the discussion respectful.';
    }catch(err){chatStatus.textContent='Chat temporarily unavailable: '+err.message;chatFeed.replaceChildren(el('div','sp-dock-empty','Community messages could not be loaded.'))}
  }
  function addMessage(m){
    if(!m||!chatFeed||chatFeed.querySelector('[data-mid="'+m.id+'"]'))return;
    const n=el('article','sp-dock-message');n.dataset.mid=m.id;
    n.append(el('strong','',m.nickname||'Guest'),el('small','',m.created_at?new Date(m.created_at).toLocaleString():''));
    n.append(el('div','',m.body||''));chatFeed.append(n);chatFeed.scrollTop=chatFeed.scrollHeight;
  }
  if(chatForm && !existing){
    chatForm.addEventListener('submit',async e=>{
      e.preventDefault();if(!chatClient){chatStatus.textContent='Chat is not connected.';return}
      const nickname=chatForm.elements.nickname?.value?.trim()||document.getElementById('chat-nickname')?.value?.trim();
      const body=chatForm.elements.body?.value?.trim()||document.getElementById('chat-message')?.value?.trim();
      if(!nickname||nickname.length<2||!body){chatStatus.textContent='Enter a nickname and message.';return}
      chatStatus.textContent='Sending…';
      const sessionKey='sportspredict_guest_session';let session;
      try{session=sessionStorage.getItem(sessionKey);if(!session){session=crypto.randomUUID();sessionStorage.setItem(sessionKey,session)}}catch(_){session='guest-'+Date.now()}
      const {data,error}=await chatClient.from('chat_messages').insert({nickname,body,guest_session:session}).select('id,nickname,body,created_at').single();
      if(error){chatStatus.textContent='Message not sent: '+error.message;return}
      addMessage(data);chatForm.reset();chatStatus.textContent='Message sent.';
    });
    initChat();
  }
})();