import"./modulepreload-polyfill-P2Xu9kJm.js";import{n as e,r as t,t as n}from"./jsx-runtime-COKUHM2G.js";var r=t(),i=e(),a=n(),o=e=>`searchWidget:${e}`,s=({children:e,...t})=>{let{name:n,targetBlank:i=!0,url:s}=t,[c,l]=(0,r.useState)(``),[u,d]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{let e=!1,t=o(n);return chrome.storage.local.get([t],n=>{if(e)return;let r=n?.[t];typeof r==`string`&&l(r),d(!0)}),()=>{e=!0}},[n]),(0,r.useEffect)(()=>{u&&chrome.storage.local.set({[o(n)]:c})},[n,c,u]),(0,a.jsx)(`div`,{className:`SearchWidget WidgetW`,children:(0,a.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),i?window.open(s(c),`_blank`):window.location=s(c)},children:[(0,a.jsxs)(`label`,{children:[`Search `,n]}),(0,a.jsx)(`br`,{}),(0,a.jsx)(`input`,{type:`text`,value:c,onChange:e=>l(e.target.value)}),(0,a.jsx)(`button`,{type:`submit`,className:`Btn btn-primary`,children:`Search`})]})})},c=`/* Forced dark theme for injected pages */
html {
  color-scheme: dark !important;
  background-color: #121212 !important;
}

html, body {
  background-color: #121212 !important;
  color: #e8e8e8 !important;
}

body *:not(img):not(video):not(picture):not(canvas):not(svg):not(iframe) {
  background-color: transparent !important;
  border-color: #444 !important;
  color: inherit !important;
}

div, section, article, main, aside, nav, header, footer,
ul, ol, li, table, thead, tbody, tr, td, th,
form, fieldset {
  background-color: #1a1a1a !important;
  color: #e8e8e8 !important;
}

a, a * {
  color: #8ab4f8 !important;
}

a:visited, a:visited * {
  color: #c58af9 !important;
}

input, textarea, select, button {
  background-color: #2a2a2a !important;
  color: #e8e8e8 !important;
  border-color: #555 !important;
  caret-color: #e8e8e8 !important;
}

input::placeholder,
textarea::placeholder {
  color: #999 !important;
}

h1, h2, h3, h4, h5, h6,
p, span, label, strong, em, small, code, pre {
  color: #e8e8e8 !important;
}

code, pre, kbd, samp {
  background-color: #242424 !important;
}

hr {
  border-color: #444 !important;
}

img, video, picture, canvas, iframe, svg {
  opacity: 0.92;
}
`;function l(){let[e,t]=(0,r.useState)([{role:`assistant`,text:`Ready. Give browser instructions; I can execute multi-step plans.`}]),[n,i]=(0,r.useState)(``),[o,l]=(0,r.useState)(!1),[u,d]=(0,r.useState)(!1),f=(0,r.useRef)(null);(0,r.useEffect)(()=>{f.current&&(f.current.scrollTop=f.current.scrollHeight)},[e]);let p=async()=>{let[e]=await chrome.tabs.query({active:!0,lastFocusedWindow:!0});if(e?.id)return e;let[t]=await chrome.tabs.query({active:!0,currentWindow:!0});return t},m=async e=>{throw Error(`Missing VITE_OPENAI_API_KEY in .env.local`)},h=async(e,t)=>{let n=String(t.action||``).toLowerCase();if(n===`click`){if(!t.selector)throw Error(`Missing "selector" for click action`);return await chrome.scripting.executeScript({target:{tabId:e},args:[t.selector],func:e=>{let t=document.querySelector(e);if(!t)throw Error(`No element found for selector: ${e}`);t.click()}}),`Clicked ${t.selector}`}if(n===`type`){if(!t.selector)throw Error(`Missing "selector" for type action`);if(typeof t.text!=`string`)throw Error(`Missing "text" for type action`);return await chrome.scripting.executeScript({target:{tabId:e},args:[t.selector,t.text,!!t.submit],func:(e,t,n)=>{let r=document.querySelector(e);if(!r)throw Error(`No element found for selector: ${e}`);if(r.focus(),r.value=t,r.dispatchEvent(new Event(`input`,{bubbles:!0})),r.dispatchEvent(new Event(`change`,{bubbles:!0})),n){let e=r.closest(`form`);e&&e.requestSubmit()}}}),`Typed into ${t.selector}`}if(n===`scroll`){let n=Number.isFinite(t.top)?t.top:0;return await chrome.scripting.executeScript({target:{tabId:e},args:[n],func:e=>{window.scrollTo({top:e,behavior:`smooth`})}}),`Scrolled to y=${n}`}if(n===`keypress`){if(!t.key)throw Error(`Missing "key" for keypress action`);return await chrome.scripting.executeScript({target:{tabId:e},args:[String(t.key)],func:e=>{let t=new KeyboardEvent(`keydown`,{key:e,bubbles:!0}),n=new KeyboardEvent(`keyup`,{key:e,bubbles:!0});document.dispatchEvent(t),document.dispatchEvent(n)}}),`Pressed key "${t.key}"`}if(n===`script`){if(typeof t.code!=`string`)throw Error(`Missing "code" for script action`);return await chrome.scripting.executeScript({target:{tabId:e},args:[t.code],func:e=>Function(e)()}),`Executed script`}throw Error(`Unsupported in-page action: ${n}`)},g=async e=>{let t=String(e.action||``).toLowerCase(),n=await p();if(!n?.id)throw Error(`No active tab found`);if(t===`navigate`){if(!e.url)throw Error(`Missing "url" for navigate action`);return await chrome.tabs.update(n.id,{url:e.url}),`Navigating to ${e.url}`}if(t===`back`)return await chrome.tabs.goBack(n.id),`Navigated back`;if(t===`forward`)return await chrome.tabs.goForward(n.id),`Navigated forward`;if(t===`wait`){let t=Math.max(0,Number(e.ms)||1e3);return await new Promise(e=>setTimeout(e,t)),`Waited ${t}ms`}return h(n.id,e)},_=async e=>{let t=[];for(let n=0;n<e.length;n+=1){let r=await g(e[n]);t.push(`Step ${n+1}: ${r}`)}return t},v=async()=>{let e=n.trim();if(e&&!o){t(t=>[...t,{role:`user`,text:e}]),i(``),l(!0);try{let n=await m(e),r=await _(n);t(e=>[...e,{role:`assistant`,text:`Action plan: ${JSON.stringify(n)}`},...r.map(e=>({role:`assistant`,text:e}))])}catch(e){t(t=>[...t,{role:`assistant`,text:`Error: ${e.message}`}])}finally{l(!1)}}};return(0,a.jsxs)(`div`,{className:`sidepanel-shell`,children:[(0,a.jsxs)(`div`,{className:`sidepanel-header`,children:[(0,a.jsx)(`button`,{type:`button`,className:`inject-dark-theme-button`,onClick:async()=>{if(!u){d(!0);try{let e=await p();if(!e?.id)throw Error(`No active tab found`);await chrome.scripting.insertCSS({target:{tabId:e.id,allFrames:!0},css:c}),t(t=>[...t,{role:`assistant`,text:`Dark theme injected into tab ${e.id}.`}])}catch(e){t(t=>[...t,{role:`assistant`,text:`Dark theme inject failed: ${e.message}`}])}finally{d(!1)}}},disabled:u,children:u?`Injecting...`:`inject dark theme`}),(0,a.jsx)(`button`,{type:`button`,className:`close-sidepanel-button`,onClick:()=>{window.close()},"aria-label":`Close sidepanel`,children:`X`})]}),(0,a.jsxs)(`div`,{className:`search-tools`,children:[(0,a.jsx)(s,{name:`Yandex`,url:e=>`https://yandex.ru/search/?text=${e}`}),(0,a.jsx)(s,{name:`Yandex pics`,url:e=>`https://yandex.ru/images/search?text=${e}`}),(0,a.jsx)(s,{name:`Youtube`,url:e=>`https://www.youtube.com/results?search_query=${e}`}),(0,a.jsx)(s,{name:`Translate a Website`,url:e=>{e=e.replace(`https://`,``);let t=e.split(`/`)[0],n=e.replace(t,``).split(`?`)[0];return`https://${t.replaceAll(`.`,`-`)}.translate.goog/${n}?_x_tr_sl=en&_x_tr_tl=es`}})]}),(0,a.jsxs)(`div`,{className:`chat-panel`,children:[(0,a.jsx)(`div`,{className:`chat-history`,ref:f,children:e.map((e,t)=>(0,a.jsx)(`div`,{className:`chat-message ${e.role}`,children:e.text},`${e.role}-${t}`))}),(0,a.jsxs)(`div`,{className:`chat-composer`,children:[(0,a.jsx)(`input`,{type:`text`,placeholder:`Type your message...`,value:n,onChange:e=>i(e.target.value),onKeyDown:e=>{e.key===`Enter`&&v()},disabled:o}),(0,a.jsx)(`button`,{type:`button`,onClick:v,disabled:o,children:o?`Sending...`:`Send`})]})]})]})}(0,i.createRoot)(document.getElementById(`root`)).render((0,a.jsx)(r.StrictMode,{children:(0,a.jsx)(l,{})}));