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
    if(chatPanel) chatPanel.classList.add('sp-dock-panel','sp-dock-chat');
    if(liveButton) liveButton.classList.add('sp-dock-launcher','sp-dock-live-btn');
    if(chatButton) chatButton.classList.add('sp-dock-launcher','sp-dock-chat-btn');
  } else {
    const dock=el('div','sp-dock'); host.appendChild(dock);
    livePanel=el('aside','sp-dock-panel sp-dock-live panel'); livePanel.id='sp-live-panel';
    const lh=el('div','sp-dock-head'); lh.append(el('h3','', 'Live Matches'));
    const lc=el('button','sp-dock-close','×'); lc.type='button'; lc.setAttribute('aria-label','Close live matches'); lh.append(lc);
    const tools=el('div','sp-dock-tools'); const refresh=el('button','','Refresh');refresh.type='button';tools.append(refresh);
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
    const status=String(ev.status||ev.status_short||ev.state||'').trim().toUpperCase();
    if(/^(FT|AET|PEN|FINISHED|ENDED|FULL TIME|FULLTIME)$/.test(status)||/FINISH|ENDED/.test(status))return 'finished';
    if(/LIVE|1H|2H|HT|ET|PEN|IN PLAY|PROGRESS/.test(status)||ev.current_minute!=null)return 'live';
    return 'other';
  }
  function teamNode(ev,side){
    const raw=ev[side+'_team']||ev[side]||{};
    const name=typeof raw==='string'?raw:(raw.name||ev[side+'_team_name']||side);
    const logo=(typeof raw==='object'&&(raw.logo||raw.logo_url||raw.image))||ev[side+'_logo']||ev[side+'_team_logo']||'';
    const node=el('span','sp-dock-team');
    if(logo){const img=document.createElement('img');img.src=logo;img.alt='';img.loading='lazy';node.append(img)}
    node.append(el('span','',String(name)));
    return node;
  }
  function renderLive(){
    const filter=livePanel.querySelector('.sp-dock-tools select')?.value||'all';
    const events=currentLiveEvents.filter(ev=>liveSection(ev)!=='other'&&(filter==='all'||String(ev.league_name||ev.league||'Football')===filter));
    liveList.replaceChildren();
    if(!events.length){liveList.append(el('div','sp-dock-empty','No live or finished games right now.'));return}
    ['live','finished'].forEach(section=>{
      const group=events.filter(ev=>liveSection(ev)===section);
      if(!group.length)return;
      liveList.append(el('div','sp-dock-section-title',section==='live'?'LIVE GAMES':'FINISHED GAMES'));
      group.sort((a,b)=>section==='live'?String(a.league_name||a.league||'').localeCompare(String(b.league_name||b.league||'')):new Date(b.event_date||b.kickoff||0)-new Date(a.event_date||a.kickoff||0));
      group.forEach(ev=>{
        const card=el('article','sp-dock-match');
        const status=String(ev.status||ev.status_short||'').replace(/[_-]/g,' ').toUpperCase();
        const minute=ev.current_minute!=null?' · '+ev.current_minute+'′':'';
        const meta=el('small','',String(ev.league_name||ev.league||'Football')+' · ');
        if(section==='live'){
          meta.append(el('span','sp-dock-live-indicator',(status||'LIVE')+minute));
        }else meta.append(document.createTextNode(status||'FULL TIME'));
        card.append(meta);
        const row=el('div','sp-dock-teams');
        const score=String(ev.home_score??'—')+' - '+String(ev.away_score??'—');
        row.append(teamNode(ev,'home'),el('strong','sp-dock-score',score),teamNode(ev,'away'));
        card.append(row);
        const key=String(ev.id??ev.event_id??((ev.home_team?.name||ev.home||'home')+'-'+(ev.away_team?.name||ev.away||'away')));
        const numeric=ev.home_score!=null&&ev.away_score!=null?[Number(ev.home_score),Number(ev.away_score)]:null;
        const previous=previousLiveScores.get(key);
        const alert=activeGoalAlerts.get(key);
        if(section==='live'&&alert&&alert.expires>Date.now())card.append(el('div','sp-dock-goal','⚽ GOAL · '+alert.team));
        if(section==='live'&&numeric&&previous&&(numeric[0]>previous[0]||numeric[1]>previous[1])){
          const team=numeric[0]>previous[0]?(ev.home_team?.name||ev.home_team||ev.home||'Home'):(ev.away_team?.name||ev.away_team||ev.away||'Away');
          const goal={team:String(team),expires:Date.now()+10000};
          activeGoalAlerts.set(key,goal);
          card.append(el('div','sp-dock-goal','⚽ GOAL · '+goal.team));
          window.setTimeout(()=>{if(activeGoalAlerts.get(key)===goal){activeGoalAlerts.delete(key);renderLive()}},10000);
        }
        if(numeric)previousLiveScores.set(key,numeric);
        liveList.append(card);
      });
    });
    if(currentFeedStamp)liveList.prepend(el('div','sp-dock-empty',currentFeedStamp));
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
  if(!existing){loadLive();window.setInterval(loadLive,60000);}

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