/* Reps checkout: Stripe Payment Links.
   Paste each link from Stripe (Dashboard > Payment Links > Copy link) between the quotes below.
   While a link is empty, its button keeps pointing at the free-preview sign-up, so the site never shows a broken checkout.
   Each Payment Link's "After payment" redirect goes to the app with its unlock code:
   https://app.repsortho.com/#unlock=<CODE> (see pwa/README.md in the private reps-app repo).
   thanks.html stays as a fallback page. */
var REPS_PAY = {
  proYearly:  'https://buy.stripe.com/fZu6oGcFm86qeDeanq3Je05',   // Pro, $349 / year
  proMonthly: 'https://buy.stripe.com/00w9AScFm4Ue9iU1QU3Je04',   // Pro, $50 / month
  mentor:     'https://buy.stripe.com/8x25kCcFm5Yi66I8fi3Je06',   // Pro + Mentor, $125 / month
  portal:     'https://billing.stripe.com/p/login/bJeeVc6gYbiCfHigLO3Je00'    // Stripe customer portal login link (manage or cancel a plan)
};

(function(){
  var OK = /^https:\/\/(buy|billing)\.stripe\.com\//;
  function live(u){ return typeof u === 'string' && OK.test(u); }
  function wire(el, url){
    if(!el) return;
    if(live(url)){ el.href = url; el.removeAttribute('target'); el.dataset.checkout = 'stripe'; }
    else { el.href = '#start'; delete el.dataset.checkout; }
  }
  var pro = document.getElementById('pro-cta');
  var by = document.getElementById('bill-y'), bm = document.getElementById('bill-m');
  function syncPro(monthly){ wire(pro, monthly ? REPS_PAY.proMonthly : REPS_PAY.proYearly); }
  if(by) by.addEventListener('click', function(){ syncPro(false); });
  if(bm) bm.addEventListener('click', function(){ syncPro(true); });
  syncPro(bm && bm.getAttribute('aria-pressed') === 'true');
  wire(document.getElementById('mentor-cta'), REPS_PAY.mentor);

  var manage = document.getElementById('manage-plan');
  if(manage){
    if(live(REPS_PAY.portal)){ manage.href = REPS_PAY.portal; manage.hidden = false; }
    else manage.hidden = true;
  }
})();
