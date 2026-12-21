(() => {
  const fields = {
    firstName:'First name',lastName:'Last name',role:'Role',specialties:'Specialties',intro:'Introduction',
    biography:'Biography',location:'Location and availability',email:'Public contact email',
    linkedin:'LinkedIn URL',instagram:'Instagram URL',shop:'Shop URL',
    heroLight:'Light hero image URL',heroEvening:'Blue hero image URL',heroDark:'Dark hero image URL'
  };
  let profile={};
  const text=(selector,value)=>document.querySelectorAll(selector).forEach(el=>{el.textContent=value||'';});
  const safeURL=value=>{try{const u=new URL(value,location.href);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
  window.SiteProfile={
    get(){return {...profile};},
    set(value={}){profile={...value};},
    apply(value={},data={}){
      profile={...value};
      const name=[profile.firstName,profile.lastName].filter(Boolean).join(' ');
      if(!name)return;
      document.title=name+' — Portfolio';
      text('.hero-name span:first-child',profile.firstName);text('.hero-name-italic',profile.lastName);
      text('.hero-eyebrow-role',profile.role);text('.hero-title em',profile.specialties);text('.hero-title span',profile.intro);
      text('.about-bio',profile.biography);document.querySelectorAll('.about-bio').forEach(el=>el.style.whiteSpace='pre-line');
      text('#page-about h1 em',profile.firstName);text('.footer-name',name);text('.footer-sub',profile.location);
      const stats=document.querySelectorAll('.about-stat-num');[data.novels?.length,data.tech?.length,data.clients?.length].forEach((n,i)=>{if(stats[i]&&n!==undefined)stats[i].textContent=n;});
      document.querySelectorAll('.footer-links').forEach(links=>{
        for(const [key,match] of [['linkedin','linkedin'],['instagram','instagram'],['shop','superhive'],['email','mailto:']]){
          const a=[...links.querySelectorAll('a')].find(a=>a.getAttribute('href')?.includes(match));if(!a)continue;
          const url=key==='email'?(profile.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)?'mailto:'+profile.email:''):safeURL(profile[key]);
          a.hidden=!url;if(url)a.href=url;
        }
      });
      for(const [key,id] of [['heroLight','heroLayerLight'],['heroEvening','heroLayerEvening'],['heroDark','heroLayerDark']]){
        const el=document.getElementById(id),url=safeURL(profile[key]);if(el&&url)el.style.setProperty('background-image',`url(${JSON.stringify(url)})`,'important');
      }
    },
    render(){
      const form=document.getElementById('profile-fields');if(!form)return;form.replaceChildren();
      for(const [key,label] of Object.entries(fields)){
        const wrap=document.createElement('label');wrap.className='form-label';wrap.style.cssText='display:block;margin:18px 0';wrap.textContent=label;
        const input=document.createElement(key==='biography'?'textarea':'input');input.className='form-input';input.value=profile[key]||'';input.style.width='100%';if(key==='biography')input.rows=8;
        input.oninput=()=>{profile[key]=input.value;window.markUnsavedChanges?.();};wrap.append(input);form.append(wrap);
      }
    }
  };
})();
(()=>{/* Ranova polish: nav tabs, footer buttons, white-area fix, ranova3d socials */
(() => {
  const css = 'body{background:#0a0f1e!important}footer,.footer,.site-footer{background:#0a0f1e!important;color:#e8ecf5!important}.footer-links{display:flex!important;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;padding:24px 16px}.footer-links a{display:inline-flex;align-items:center;min-height:44px;padding:10px 18px;border:1px solid rgba(255,255,255,.4);border-radius:999px;color:#fff!important;text-decoration:none!important}.footer-links a:hover,.footer-links a:focus-visible{background:#fff;color:#0a0f1e!important}';
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  const tabs = [['Discuss a project','/contact'],['Selected work','/case-studies'],['Tool guides','/tools']];
  const socials = [['youtube.com','https://www.youtube.com/@ranova3d'],['artstation.com','https://www.artstation.com/ranova3d'],['instagram.com','https://www.instagram.com/ranova3d'],['x.com','https://x.com/ranova3d'],['twitter.com','https://x.com/ranova3d']];
  function polish(){
    document.querySelectorAll('a[href]').forEach(a=>{
      const href = a.getAttribute('href') || '';
      for (const [match,url] of socials) if (href.includes(match)) a.href = url;
      if (/blendermarket|superhivemarket\.com\/?$/.test(href)) { a.href='https://superhivemarket.com/creators/ranabdullah1'; if (/blender market/i.test(a.textContent)) a.textContent='Superhive store'; }
    });
    const nav = document.querySelector('nav'); if (!nav) return;
    const sample = nav.querySelector('a[href]');
    for (const [label,href] of tabs) {
      if (nav.querySelector('a[href="'+href+'"]')) continue;
      const a = document.createElement('a'); a.href=href; a.textContent=label;
      if (sample) a.className = sample.className;
      a.setAttribute('data-ranova-tab',''); nav.appendChild(a);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', polish); else polish();
  setTimeout(polish, 1500);
})();
(()=>{/* Superhive deals row (top), all product links (bottom), card alignment */
(() => {
  const store='https://superhivemarket.com/creators/ranabdullah1';
  const deals=[['Winter Sale — 25% off',store],['Complete Ranova Toolkit bundle — $89.99','https://superhivemarket.com/bundles/complete-ranova-toolkit'],['Creator Workflow bundle — $36.99','https://superhivemarket.com/bundles/ranova-creator-workflow-bundle'],['Blender Optimization & Unity Export bundle — $28.99','https://superhivemarket.com/bundles/blender-optimization--unity-export-bundle'],['Christmas coupon — extra 10% off',store],['Superhive store',store]];
  const products=[['Ranova Smart Retopo','https://superhivemarket.com/products/ranova-smart-retopo-measured-quad-previews-uvs-and-paint-transfer-for-blender'],['Ranova Product Studio','https://superhivemarket.com/products/1-click-product-render-setup'],['Ranova Pro Camera Tools','https://superhivemarket.com/products/pro-camera-tools-for-blender--realistic-cinematic-camera-system'],['Ranova LOD Studio','https://superhivemarket.com/products/1-click-lod-generator'],['Ranova Documentation Studio','https://superhivemarket.com/products/auto-documentation-generator-for-blender'],['Unity Bridge Exporter','https://superhivemarket.com/products/unity-bridge-exporter--one-click-blender-to-unity-fbx-pipeline'],['Stable Dropper','https://superhivemarket.com/products/stable-dropper'],['Smart Scene Optimizer','https://superhivemarket.com/products/smart-scene-optimizer-for-blender'],['Quick Decimator & Optimizer','https://superhivemarket.com/products/quick-decimator--optimizer']];
  const css='.ranova-deals{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;padding:20px 16px}.ranova-deals a{display:inline-flex;align-items:center;min-height:44px;padding:10px 18px;border:1px solid rgba(255,255,255,.4);border-radius:999px;color:#fff!important;text-decoration:none!important;background:rgba(255,255,255,.06)}.ranova-deals a:hover{background:#fff;color:#0a0f1e!important}main a{color:inherit}main img{aspect-ratio:16/9;object-fit:cover;width:100%}';
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function row(items,label){const d=document.createElement('div');d.className='ranova-deals';d.setAttribute('aria-label',label);for(const[t,h]of items){const a=document.createElement('a');a.textContent=t;a.href=h;a.target='_blank';a.rel='noopener';d.appendChild(a);}return d;}
  function add(){if(!/software/.test(location.pathname)&&!/Built Software/.test(document.body.textContent))return;const h=document.querySelector('h1');if(h&&!document.querySelector('[data-ranova-deals]')){const r=row(deals,'Superhive deals, bundles, sale and coupon');r.dataset.ranovaDeals='';h.after(r);}const f=document.querySelector('footer');if(f&&!document.querySelector('[data-ranova-products]')){const r=row(products,'All Ranova products on Superhive');r.dataset.ranovaProducts='';f.before(r);}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();setTimeout(add,1500);
})();
