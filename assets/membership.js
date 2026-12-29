(() => {
  'use strict';
  if (window.__spMembershipLoaded) return;
  window.__spMembershipLoaded = true;
  const ACCOUNT_URL = 'account.html';
  const PREMIUM_URL = 'premium.html';
  const configUrl = 'data/supabase-public-config.json';
  let clientPromise;
  async function getClient() {
    if (!clientPromise) clientPromise = (async () => {
      const response = await fetch(configUrl, {cache:'no-store'});
      if (!response.ok) throw new Error('Unable to load account configuration.');
      const config = await response.json();
      const {createClient} = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
      return createClient(config.url, config.publishable_key);
    })();
    return clientPromise;
  }
  function addNavLinks() {
    document.querySelectorAll('header nav, .site-header nav').forEach(nav => {
      if (nav.querySelector('[data-sp-account-link], a[href=account.html]')) return;
      const account = document.createElement('a');
      account.href = ACCOUNT_URL;
      account.textContent = 'My Account';
      account.dataset.spAccountLink = 'true';
      const premium = document.createElement('a');
      premium.href = PREMIUM_URL;
      premium.textContent = 'Premium';
      premium.dataset.spPremiumLink = 'true';
      nav.append(account, premium);
    });
  }
  addNavLinks();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addNavLinks);
  window.SportsPredictMembership = {
    getClient,
    async getUser() { const client = await getClient(); const {data,error}=await client.auth.getUser(); if(error) throw error; return data.user; },
    async signOut() { const client=await getClient(); const {error}=await client.auth.signOut(); if(error) throw error; location.href=ACCOUNT_URL; }
  };
})();