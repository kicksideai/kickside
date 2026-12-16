-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The self-contained OAuth consent page. It carries no server data: the page
-- script reads the session token from the browser, asks the authenticated API
-- (context, presets, consent) and renders every value with textContent. The
-- inline style and script carry the per-response nonce of the page policy.

local M = {}

local STYLE = [==[
:root{color-scheme:light dark;
--c-bg:var(--p-content-background,Canvas);--c-text:var(--p-text-color,CanvasText);
--c-muted:var(--p-text-muted-color,color-mix(in srgb,CanvasText 65%,transparent));
--c-border:var(--p-content-border-color,color-mix(in srgb,CanvasText 18%,transparent));
--c-primary:var(--p-button-primary-background,#c0341d);--c-primary-text:var(--p-button-primary-color,#fff);
--c-primary-hover:var(--p-button-primary-hover-background,color-mix(in srgb,var(--c-primary) 85%,black));
--c-danger:var(--p-danger-500,#dc2626);--c-warn:var(--p-warn-500,#f59e0b);
--c-field:var(--p-inputtext-background,var(--c-bg));--c-focus:var(--p-primary-color,var(--c-primary))}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px;
font-family:"Inter",system-ui,sans-serif;font-size:14px;line-height:1.45;color:var(--c-text);
background:color-mix(in srgb,var(--c-bg) 92%,var(--c-text) 8%)}
main{width:100%;max-width:420px;padding:32px;background:var(--c-bg);border-radius:12px;
border:1px solid var(--c-border);box-shadow:0 4px 24px color-mix(in srgb,var(--c-text) 8%,transparent)}
.brand{text-align:center;margin-bottom:20px}
.brand img{width:48px;height:48px;border-radius:12px;margin-bottom:12px}
h1{font-size:18px;font-weight:600;margin:0;overflow-wrap:anywhere}
h1:focus{outline:none}
.hint,.muted{color:var(--c-muted);font-size:13px}
.hint{margin:6px 0 0}
p{margin:0}
.block{margin-top:18px}
label{display:block;font-size:12px;font-weight:500;color:var(--c-muted);margin-bottom:6px}
select{width:100%;padding:9px 10px;font:inherit;color:var(--c-text);background:var(--c-field);
border:1px solid var(--c-border);border-radius:6px}
a{color:var(--c-primary)}
:is(a,button,select):focus-visible{outline:2px solid var(--c-focus);outline-offset:2px}
.label{display:block;font-size:12px;font-weight:500;color:var(--c-muted);margin-bottom:6px}
.dest{padding:10px 12px;border:1px solid var(--c-border);border-radius:8px;overflow-wrap:anywhere}
.dest .dim{color:var(--c-muted)}
.dest b{font-weight:600}
.nowrap{white-space:nowrap}
#status{font-size:13px;color:var(--c-muted)}
.note{margin-top:18px;padding:10px 12px;border-radius:8px;border:1px solid var(--c-border)}
.notice{margin-top:8px;padding:8px 10px;border-radius:8px;font-size:13px;
background:color-mix(in srgb,var(--c-warn) 14%,transparent);border:1px solid color-mix(in srgb,var(--c-warn) 40%,transparent)}
.msg{margin-top:18px;padding:10px 12px;border-radius:8px;font-size:13px;overflow-wrap:anywhere;
background:color-mix(in srgb,var(--c-danger) 10%,transparent);border:1px solid color-mix(in srgb,var(--c-danger) 30%,transparent)}
.row{display:flex;gap:10px;margin-top:22px}
.btn{flex:1;padding:10px 14px;font:inherit;font-weight:500;border-radius:6px;cursor:pointer;
border:1px solid var(--c-border);background:transparent;color:var(--c-text);text-align:center;text-decoration:none}
.btn.primary{background:var(--c-primary);border-color:var(--c-primary);color:var(--c-primary-text)}
.btn.primary:hover:not(:disabled){background:var(--c-primary-hover)}
.btn:disabled{opacity:.6;cursor:default}
[hidden]{display:none!important}
@media (max-width:420px){main{padding:20px}.row{flex-direction:column-reverse}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
]==]

local BODY = [==[
<main>
<div class="brand"><img id="logo" src="/app/kickside-icon.svg" alt="" width="48" height="48"><h1 id="title" tabindex="-1">Connect to KickSide</h1>
<p class="hint" id="subtitle"></p></div>
<p id="status" role="status" aria-live="polite">Checking request...</p>
<div id="error" class="msg" role="alert" hidden><p id="error-text"></p>
<div class="row" id="error-actions"><a class="btn" id="retry" href="#" hidden>Try again</a><a class="btn primary" id="sign-in-again" href="#" hidden>Sign in again</a></div></div>
<p id="answered" class="note" role="status" hidden>This request was already answered. Start again from the app.</p>
<div id="request" hidden>
<div id="account-line" hidden><p class="muted">Signed in as <b id="account"></b></p><p class="muted"><a id="use-another" class="nowrap" href="#">Use another account</a></p></div>
<p class="block" id="meaning">This app will be able to use your KickSide tools as you.</p>
<div class="block"><label for="preset">Tool access</label><select id="preset"><option value="">All tools I can use</option></select>
<p class="hint" id="preset-description" aria-live="polite">Everything your account can use.</p></div>
<div class="block"><span class="label">After you choose, you are sent to</span>
<div class="dest"><span id="destination"><span class="dim" id="dest-prefix"></span><b id="dest-registrable"></b></span> <span id="destination-kind" class="muted"></span></div>
<p class="notice" id="destination-warning" hidden></p></div>
<div class="row"><button class="btn" id="deny" type="button">Deny</button><button class="btn primary" id="approve" type="button">Allow</button></div>
</div></main>
]==]

local SCRIPT = [==[
(function(){
"use strict";
var KEY="@wippy_token_info",BOUNCE="mcp_consent_signin_from",MAX_NAME=60;
var $=function(id){return document.getElementById(id)};
var qs=new URLSearchParams(location.search);
var here=location.pathname+location.search;
var loginURL="/login?next="+encodeURIComponent(here);
var token="";
try{var info=JSON.parse(localStorage.getItem(KEY)||"null");token=info&&typeof info.token==="string"?info.token:""}catch(e){}
var ctx=null,busy=false,product="KickSide",clientName="";
var ANSWERED="mcp_consent_answered:"+here;

// A cheap non-reversible marker: tells a freshly signed-in token from the
// rejected one without keeping the token itself anywhere else.
function marker(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return String(h>>>0)+":"+t.length}
var returning=false;
try{var from=sessionStorage.getItem(BOUNCE);if(from!==null){sessionStorage.removeItem(BOUNCE);returning=from!==marker(token)}}catch(e){}

function show(id,on){$(id).hidden=!on}
function answered(){try{return sessionStorage.getItem(ANSWERED)==="1"}catch(e){return false}}
function markAnswered(){try{sessionStorage.setItem(ANSWERED,"1")}catch(e){}}
function showAnswered(){["request","error"].forEach(function(id){show(id,false)});$("status").textContent="";show("answered",true)}
function paint(){
  var t=$("title");t.textContent="";
  if(ctx){t.append("Allow ");var b=document.createElement("bdi");b.textContent=clientName;t.append(b," to use "+product+"?")}
  else t.textContent="Connect to "+product;
  $("meaning").textContent="This app will be able to use your "+product+" tools as you.";
}
function clean(s){return String(s).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028\u2029\u202a-\u202e\u2066-\u2069\ufeff]/g,"")}
function shorten(s){var a=Array.from(clean(s));return a.length>MAX_NAME?a.slice(0,MAX_NAME).join("")+"\u2026":a.join("")}
function fail(message,opts){
  opts=opts||{};
  show("request",false);$("status").textContent="";
  $("error-text").textContent=message;
  $("sign-in-again").href=loginURL;
  show("sign-in-again",!!opts.signIn);
  var retry=$("retry");retry.href=here;show("retry",!!opts.retry);
  show("error",true);$("title").focus();
}
function toLogin(){
  try{sessionStorage.setItem(BOUNCE,marker(token))}catch(e){}
  $("status").textContent="Signing in...";
  location.replace(loginURL);
}
function unauthorized(){
  if(returning){fail("Your sign-in was not accepted for this request. Sign in again to continue.",{signIn:true});return}
  toLogin();
}
function api(path,init){
  init=init||{};
  init.headers=Object.assign({Authorization:"Bearer "+token,"Content-Type":"application/json"},init.headers||{});
  return fetch(path,init).then(function(r){
    return r.json().catch(function(){return {}}).then(function(data){return {status:r.status,ok:r.ok&&data.success===true,data:data}});
  });
}
function call(path,init){
  return api(path,init).then(function(r){
    if(r.status===401){unauthorized();return new Promise(function(){})}
    if(!r.ok){var e=new Error(typeof r.data.error==="string"?r.data.error:"The request could not be completed.");e.status=r.status;throw e}
    return r.data;
  });
}
function message(e){return e.status||e.shown?e.message:"Unable to reach the server. Check your connection and try again."}
function destination(uri){
  var u;try{u=new URL(uri)}catch(e){return null}
  var host=u.hostname.replace(/^\[|\]$/g,"");
  var loopback=u.protocol==="http:"&&(host==="localhost"||host==="127.0.0.1"||host==="::1");
  var secure=u.protocol==="https:";
  return {host:u.hostname,port:u.port,fallback:u.protocol,loopback:loopback,secure:secure,scheme:u.protocol};
}
// The whole host is shown; the last two labels and the port stand out so the
// registrable domain stays visible when the name is long.
function showHost(d){
  if(!d.host){$("dest-prefix").textContent="";$("dest-registrable").textContent=d.fallback;return}
  var labels=d.host.split("."),ip=/^[0-9.]+$/.test(d.host)||d.host.indexOf(":")>=0,cut=ip||labels.length<=2?0:labels.length-2;
  $("dest-prefix").textContent=cut?labels.slice(0,cut).join(".")+".":"";
  $("dest-registrable").textContent=labels.slice(cut).join(".")+(d.port?":"+d.port:"");
}
function describePreset(list){
  var sel=$("preset"),box=$("preset-description");
  function sync(){var p=list.find(function(x){return x.id===sel.value});box.textContent=p?(p.description||p.name):"Everything your account can use."}
  sel.addEventListener("change",sync);sync();
}
function render(c,presets,me){
  ctx=c;
  clientName=shorten(c.client_name||"An application");
  paint();
  $("subtitle").textContent="The name is chosen by the app and is not verified.";
  var d=destination(c.redirect_uri);
  if(!d){fail("This request has no valid return address. Close this window and start again from the app.");return}
  showHost(d);
  $("destination-kind").textContent=d.loopback?"(an app on this computer)":"";
  var warn=$("destination-warning");
  if(!d.loopback&&!d.secure){warn.textContent="This address is not a secure web address ("+shorten(d.scheme)+"). Only continue if you trust this app.";warn.hidden=false}
  if(me){$("account").textContent=shorten(me.full_name||me.email||"");show("account-line",!!(me.full_name||me.email));
    $("use-another").href=loginURL}
  var sel=$("preset");
  presets.forEach(function(p){var o=document.createElement("option");o.value=p.id;o.textContent=shorten(p.title||p.name||p.id);sel.append(o)});
  describePreset(presets);
  $("status").textContent="";show("request",true);$("title").focus();
}
function target(uri){location.assign(uri)}
function approve(){
  if(busy||!ctx)return;busy=true;
  $("approve").disabled=true;$("deny").disabled=true;$("status").textContent="Allowing...";
  var mint={},preset=$("preset").value;if(preset)mint.policy={preset:preset};
  var params={response_type:qs.get("response_type")||"code",client_id:qs.get("client_id"),redirect_uri:qs.get("redirect_uri"),
    code_challenge:qs.get("code_challenge"),code_challenge_method:qs.get("code_challenge_method"),state:qs.get("state"),resource:qs.get("resource")};
  call("/api/v1/mcp/oauth/consent",{method:"POST",body:JSON.stringify({params:params,mint:mint})}).then(function(r){
    if(typeof r.redirect_to!=="string"||r.redirect_to.indexOf(ctx.redirect_uri)!==0){var x=new Error("The server returned an unexpected return address.");x.shown=true;throw x};
    $("status").textContent="Allowed. Returning to the app...";
    markAnswered();
    target(r.redirect_to);
  }).catch(function(e){
    busy=false;$("approve").disabled=false;$("deny").disabled=false;$("status").textContent="";
    $("error-text").textContent=message(e);show("error",true);show("retry",false);show("sign-in-again",false);
  });
}
function deny(){
  if(busy||!ctx)return;busy=true;
  var u=new URL(ctx.redirect_uri);u.searchParams.set("error","access_denied");
  var s=qs.get("state");if(s)u.searchParams.set("state",s);
  $("approve").disabled=true;$("deny").disabled=true;$("status").textContent="Denied. Returning to the app...";
  markAnswered();
  target(u.toString());
}
$("approve").addEventListener("click",approve);
$("deny").addEventListener("click",deny);
fetch("/api/public/branding",{headers:{Accept:"application/json"}}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!d||!d.success)return;
  if(d.title){product=shorten(d.title);document.title="Connect to "+product;if(!answered())paint()}
  if(d.logo_url)$("logo").src=d.logo_url;
}).catch(function(){});
$("logo").addEventListener("error",function(){$("logo").hidden=true});
$("sign-in-again").addEventListener("click",function(){try{sessionStorage.setItem(BOUNCE,marker(token))}catch(e){}});
$("use-another").addEventListener("click",function(){try{sessionStorage.setItem(BOUNCE,marker(token))}catch(e){}});
window.addEventListener("pageshow",function(e){if(e.persisted&&answered())showAnswered()});
if(answered()){showAnswered();return}
if(!token){unauthorized();return}
Promise.all([
  call("/api/v1/mcp/oauth/context?"+qs.toString()),
  call("/api/v1/mcp/presets"),
  api("/api/v1/user/me").then(function(r){if(r.status===401){unauthorized();return new Promise(function(){})}return r.ok?r.data.user:null}).catch(function(){return null})
]).then(function(r){render(r[0],r[1].presets||[],r[2])}).catch(function(e){
  fail(message(e),{retry:!e.status||e.status>=500});
});
})();
]==]

-- render returns the page for one response; nonce is the CSP nonce.
function M.render(nonce: string): string
    return table.concat({
        '<!doctype html>\n<html lang="en"><head><meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width,initial-scale=1">',
        '<meta name="referrer" content="no-referrer"><meta name="robots" content="noindex">',
        '<meta name="color-scheme" content="light dark"><title>Connect to KickSide</title>',
        '<script src="/api/public/facade/theme-persist.js"></script>',
        '<link rel="stylesheet" href="/api/public/facade/variables.css">',
        '<style nonce="', nonce, '">', STYLE, '</style></head><body>',
        BODY,
        '<noscript>Connecting an app needs JavaScript. Enable it and reload this page.</noscript>',
        '<script nonce="', nonce, '">', SCRIPT, '</script></body></html>',
    })
end

-- policy is the Content-Security-Policy of the page for one nonce.
function M.policy(nonce: string): string
    return "default-src 'none'; script-src 'self' 'nonce-" .. nonce .. "'; style-src 'self' 'nonce-" .. nonce
        .. "'; connect-src 'self'; img-src 'self' https: data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
end

return M
