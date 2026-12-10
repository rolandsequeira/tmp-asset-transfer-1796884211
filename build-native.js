(async()=>{
window.__crxBuild={status:'running'};
try{
const CID='6b1a3f448b986031da69185a',WID='6a428af94024a45910ecb90b';
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n))).map(b=>b.toString(16).padStart(2,'0')).join('');
const cdn=(id,file)=>`https://images.squarespace-cdn.com/content/v1/${WID}/${id}/${file}`;
const IMG={
 hero:cdn('a40928ee-8d90-408e-bd08-c3250193c17d','hero-book.webp'),
 cover:cdn('155450b8-ae57-47b8-8a40-084e2469675d','cover-thumb.webp'),
 product:cdn('608afc38-d76d-419b-afc3-aea55cc2a73d','product-cover.webp'),
 spread:cdn('2ffb67cb-5441-45c4-a358-71a0df168378','book-spread.webp'),
 inside:cdn('faa2623b-19f3-45c8-93f6-9b4b3662859b','resource-sheet.webp'),
 collection:cdn('a846f8be-8f3a-4ffe-a4c9-07bbff37339e','collection.webp'),
 founder:cdn('c6f66ea8-e1a0-43be-b843-49f65694544d','founder-photo.webp'),
 logoColor:cdn('1883225a-9b3d-4368-95ca-334e0c9164ec','logo-color.webp'),
 logoWhite:cdn('b38057c4-400b-4398-9c31-4f0bc49c11e0','logo-white.webp')
};
async function crumbPost(path,params){
 async function go(c){return fetch(path+(c?(path.includes('?')?'&':'?')+'crumb='+encodeURIComponent(c):''),{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded','Accept':'application/json'},body:new URLSearchParams(params).toString()})}
 let r=await go(),t=await r.text(),j;try{j=JSON.parse(t)}catch{j={}}
 if(j.crumbFail&&j.crumb){r=await go(j.crumb);t=await r.text();j=JSON.parse(t)}
 return j;
}
async function imageId(url){
 const assetId=url.split('/')[6];
 const j=await crumbPost('/api/uploads/images/asset-reference',{assetId,libraryId:WID,recordType:'2'});
 return j.media?.[0]?.id;
}
const ids={};
for(const [k,u] of Object.entries(IMG)) ids[k]=await imageId(u);
const tr=()=>({rotation:{z:{value:0,unit:'deg'}},scale:{x:{value:100,unit:'%'},y:{value:100,unit:'%'}},opacity:{value:100,unit:'%'},offset:{x:{value:0,unit:'px'},y:{value:0,unit:'px'}},origin:{x:{value:50,unit:'%'},y:{value:50,unit:'%'}},skew:{x:{value:0,unit:'deg'},y:{value:0,unit:'deg'}}});
const lay=(x,y,x2,y2,z)=>({start:{x,y},end:{x:x2,y:y2},isLocked:false,stickyScroll:{enabled:false,offset:{unit:'px',value:0},position:'top'},verticalAlignment:'top',visible:true,zIndex:z});
const col=(r,g,b)=>({customColor:`rgb(${r}, ${g}, ${b})`,type:'CUSTOM_COLOR'});
const size=(v,u)=>({value:v,unit:u});
const cont=(color=null,pad=0,rad=0)=>{
 const cs={backgroundEnabled:!!color,backgroundColor:color?col(...color):{type:'THEME_COLOR'},blendMode:'normal',blur:{blurRadius:size(15,'px'),enabled:false,filterType:'backdrop'},borderRadii:{bottomLeft:size(rad,'px'),bottomRight:size(rad,'px'),topLeft:size(rad,'px'),topRight:size(rad,'px')},linecap:'square',padding:{bottom:size(pad,'%'),left:size(pad,'%'),right:size(pad,'%'),top:size(pad,'%')},stretchedToFill:true,stroke:{color:{type:'THEME_COLOR'},dashLength:size(4,'px'),gapLength:size(4,'px'),linecap:'square',style:'none',thickness:size(2,'px')}};
 if(!color)return {backgroundEnabled:false,stretchedToFill:false};
 return cs;
};
function block(id,layout,content){return {layout,content:{value:{id,type:1337,...content}}}}
function txt(html,d,m,z=1,bg=null,pad=0,rad=0){
 if(bg)html=`<div style="box-sizing:border-box;width:100%;height:100%;overflow:hidden;background:rgb(${bg[0]},${bg[1]},${bg[2]});padding:${pad}%;border-radius:${rad}px">${html}</div>`;
 const id=hex(10),cs=cont();return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.html',value:{engine:'wysiwyg',source:html,html,textAttributes:[],animations:[],breakpointOverrides:{},transforms:tr(),containerStyles:cs},containerStyles:cs})};
}
function shape(color,d,m,z=0,rad=0){
 return txt(`<span style="position:absolute;inset:0;display:block;pointer-events:none;background:rgb(${color[0]},${color[1]},${color[2]});border-radius:${rad}px"></span>`,d,m,z);
}
function linkbtn(label,url,d,m,z=2,kind='blue'){
 const bg=kind==='blue'?'#1a55d5':kind==='white'?'#ffffff':'transparent';
 const fg=kind==='blue'?'#ffffff':kind==='whiteonblue'?'#ffffff':'#111622';
 const border=kind==='whiteonblue'?'#ffffff':kind==='white'?'#ffffff':kind==='blue'?'#1a55d5':'#111622';
 const html=`<p style="margin:0;height:100%;text-align:center"><a href="${url}" style="box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;height:100%;min-height:52px;border-radius:999px;border:2px solid ${border};background:${bg};color:${fg};text-decoration:none;font-family:'Plus Jakarta Sans',Inter,Arial,sans-serif;font-size:16px;font-weight:800">${label}</a></p>`;
 return txt(html,d,m,z);
}
function btn(label,url,d,m,z=2,variant='primary'){
 const id=hex(10);return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.button',value:{buttonText:label,buttonLink:url,newWindow:false,buttonAlignment:'center',buttonSize:'medium',buttonVariant:variant,containerStyles:{stretchedToFill:true},transforms:tr(),animations:[],breakpointOverrides:{}},containerStyles:cont()})};
}
function img(key,alt,d,m,z=1){
 const id=hex(10),assetUrl=IMG[key];const br={topLeft:{unit:'px',value:0},topRight:{unit:'px',value:0},bottomLeft:{unit:'px',value:0},bottomRight:{unit:'px',value:0}};
 return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.imageFluid',value:{assetUrl,imageId:ids[key],layout:'caption-below',linkTo:'',imageLink:'image',buttonText:'',lightbox:false,lightboxTheme:'dark',stretch:false,description:{source:'',engine:'wysiwyg',html:''},title:{source:'',engine:'wysiwyg',html:''},subtitle:{source:'',engine:'wysiwyg',html:''},designLayout:'fluid',imagePosition:'center',combinationAnimation:'site-default',individualImageAnimation:'site-default',individualTextAnimation:'site-default',imageCropType:'css_styles',borderRadii:br,imageOverlay:{enabled:false,color:{type:'THEME_COLOR'},blendMode:'normal'},imageEffect:{type:'none'},containerStyles:{backgroundEnabled:false,stretchedToFill:true},altText:alt,animations:[],breakpointOverrides:{},transforms:tr()},containerStyles:cont()})};
}
function prod(d,m,z=2,title=true){
 const id=hex(10),cs=cont();return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.product',value:{alignment:'left',showTitle:title,showBuyButton:true,showQuantity:true,showPrice:true,showExcerpt:false,showImage:false,productId:'6a429a1b7d679361b81c4ccc',productQuickViewEnabled:false,addToCartButtonVariant:'primary',animations:[],breakpointOverrides:{},transforms:tr()},containerStyles:cs})};
}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const pj=(txt,fs=16,color='#111622',weight=500,tag='p',lh=1.45,align='left')=>{const fss=typeof fs==='number'?fs+'px':fs;return `<${tag} style="white-space:pre-wrap;font-family:'Plus Jakarta Sans',Inter,Arial,sans-serif;font-size:${fss};line-height:${lh};color:${color};font-weight:${weight};text-align:${align}">${txt}</${tag}>`};
const inter=(txt,fs=54,color='#111622',weight=800,tag='h2',lh=1.12)=>{const fluid=typeof fs==='number'?`clamp(${Math.round(fs*.56)}px,${(fs*100/1440).toFixed(2)}vw,${fs}px)`:fs;return pj(txt,fluid,color,weight,tag,lh)};
function section(blocks,rows,mobileRows,theme='light'){
 const id=hex(12),fid=hex(12),pid=hex(12),regionId=window.__crxRegionId;
 return {sectionName:'FLUID_ENGINE',id,isCloneable:false,styles:{backgroundWidth:'background-width--full-bleed',imageOverlayOpacity:.15,sectionHeight:'section-height--small',customSectionHeight:1,horizontalAlignment:'horizontal-alignment--center',verticalAlignment:'vertical-alignment--middle',contentWidth:'content-width--wide',customContentWidth:60,sectionTheme:theme,sectionAnimation:'none',backgroundMode:'image'},sourceType:'blank',regionId,parentSectionId:pid,fluidEngineContext:{id:fid,gridSettings:{rowGap:{unit:'px',value:11},columnGap:{unit:'px',value:11},rowStretch:false,breakpointSettings:{mobile:{rows:mobileRows,columns:8,rowSize:{unit:'vw',value:6}},desktop:{rows,columns:24,rowSize:{unit:'vw',value:2}}}},gridContents:blocks.map(b=>b.obj)},childrenEstimatedLayouts:blocks.map(b=>({refId:b.id,breakpointLayouts:[{breakpointId:'system_desktop',width:{unit:'px',value:500}},{breakpointId:'system_mobile',width:{unit:'px',value:300}}]}))};
}
const arr=a=>a.map(x=>x);
const sections=[];
// Hero — Figma: 900px desktop / 997px mobile
sections.push(section([
 shape([238,244,253],[13,0,25,22],[1,19,9,36],0),
 txt(pj('CLINICAL EDUCATION COMPANY',15,'#111622',800,'p',1.2),[3,2,10,3],[1,2,9,3]),
 txt(inter('Think Better.<br>Chart Better.',88,'#111622',900,'h1',1.03),[3,3,13,10],[1,3,9,12]),
 txt(pj('Pocket-sized clinical education guides created by a practicing emergency medicine physician assistant and university educator—built to bridge classroom knowledge and real-world patient care.',20,'#111622',500,'p',1.45),[3,10,13,14],[1,12,9,18]),
 linkbtn('Shop Books →','/books-guide',[3,14,7,16],[1,44,9,46],2,'blue'),
 linkbtn('Look Inside the Book','/whats-inside',[8,14,13,16],[1,47,9,49],2,'white'),
 img('hero','ChartRx My Clinical Year',[15,1,22,18],[1,19,9,35],1),
 shape([255,255,255],[15,14,23,22],[1,35,9,40],1,14),
 prod([15,14,23,22],[1,35,9,40],2,true),
 img('founder','Justin G. Joffe',[3,17,5,20],[1,39,3,42],2),
 txt(pj('<strong>Justin G. Joffe</strong><br>Emergency Medicine PA · University Educator',18,'#0b1220',700,'p',1.35),[5,17,13,20],[3,39,9,43],2)
],23,51,'white'));
// Founder — Figma: 550px desktop / compact credential grid
const cred=(t,d,m)=>txt(pj(`<strong>${t[0]}</strong><br><span style="color:#3e4756;font-size:16px;font-weight:500">${t[1]}</span>`,27,'#0b1220',800,'p',1.28),d,m,1,[238,244,253],6,8);
sections.push(section([
 txt(pj('01 — THE FOUNDER',15,'#5e6877',800),[3,1,10,2],[1,1,9,3]),
 txt(inter('Built by a Clinician.<br>Driven by Education.',52),[3,2,11,7],[1,3,9,10]),
 txt(pj('Created by Justin G. Joffe, an emergency medicine PA who still practices and teaches.',18,'#111622',500),[3,8,11,11],[1,10,9,14]),
 txt(pj('<span style="color:#1a55d5;font-weight:800">Meet the founder →</span>',16,'#1a55d5',800),[3,11,10,12],[1,14,7,16]),
 cred(['DMSc','Doctor of Medical Science'],[11,3,14,7],[1,17,5,21]),
 cred(['PA-C','Certified Physician Assistant'],[15,3,18,7],[5,17,9,21]),
 cred(['CAQ-EM','Certificate of Added Qualifications, Emergency Medicine'],[19,3,22,8],[1,21,5,26]),
 cred(['PHPE','Prehospital Physician Extender'],[11,8,14,12],[5,21,9,25]),
 cred(['Educator','Adjunct professor teaching undergraduate and graduate courses'],[15,8,18,12],[1,26,5,31]),
 cred(['Published Author','Peer-Reviewed EMTALA & Healthcare Policy'],[19,8,22,12],[5,26,9,31])
],13,33,'white'));
// Book / shop — Figma: 1177px desktop / 1100px mobile
sections.push(section([
 shape([238,244,253],[1,0,25,29],[1,0,9,44],0),
 txt(pj('02 — THE BOOK',15,'#5e6877',800),[3,2,10,3],[1,1,9,3]),
 txt(inter('Practical guides built for<br>rotations and real shifts.',52),[3,3,13,8],[1,3,9,10]),
 txt(pj('Not a board review book.<br>Not another textbook.',18,'#111622',500),[15,4,21,7],[1,10,9,14]),
 shape([255,255,255],[4,9,21,28],[1,15,9,44],0,18),
 img('product','ChartRx My Clinical Year book',[5,10,11,27],[2,16,8,28],1),
 txt(inter('ChartRx™ My Clinical Year',30,'#111622',800,'h3',1.15)+pj('A pocket-sized clinical-year guide for rotations, documentation, workflow and real-world decision making.',17,'#5e6877',500,'p',1.45),[13,12,19,18],[2,29,8,34],1),
 prod([13,18,20,27],[2,35,8,43],1,false)
],30,45,'white'));
// Inside the book — Figma: 922px desktop / 1121px mobile
const step=(n,text,d,m)=>txt(pj(`<span style="display:inline-flex;width:26px;height:26px;border-radius:50%;background:#1a55d5;color:#fff;align-items:center;justify-content:center;font-size:14px;margin-right:12px;vertical-align:middle">${n}</span>${text}`,15,'#111622',700,'p',1.4),d,m,2,[255,255,255],4,999);
const pill=(text,d,m)=>txt(pj(text,15,'#111622',700,'p',1.2,'center'),d,m,2,[255,255,255],4,999);
sections.push(section([
 txt(pj('03 — INSIDE THE BOOK',15,'#5e6877',800),[3,1,10,2],[1,1,9,3]),
 txt(inter('Built to be used on shift,<br>not shelved.',52),[3,2,12,7],[1,3,9,10]),
 step(1,'Over-documentation vs. a stronger approach',[3,8,12,10],[1,28,9,31]),
 step(2,'Clinical Pills',[3,10,12,12],[1,31,9,34]),
 step(3,'Plain-language teaching you can read between patients',[3,12,12,14],[1,34,9,37]),
 txt(pj('<em>“Complete does not always mean useful.”</em><br><span style="font-size:15px;color:#5e6877;font-weight:400">From the Clinical Pills, Part II</span>',23,'#111622',700,'p',1.35),[3,14,12,18],[1,38,9,43],2,[255,255,255],4,12),
 txt(pj('<strong>Short “Clinical Pills”, side-by-side comparisons and real examples you can read between patients.</strong>',19,'#111622',600),[3,18,12,21],[1,44,9,48]),
 pill('Clinical rotations',[3,21,7,23],[1,49,4,51]),
 pill('Documentation',[7,21,11,23],[4,49,9,51]),
 pill('Workflow',[11,21,13,23],[1,52,4,54]),
 pill('Clinical reasoning',[13,21,16,23],[4,52,9,54]),
 linkbtn('Look Inside the Book','/whats-inside',[3,23,8,25],[1,55,7,57],2,'blue'),
 img('spread','Inside the ChartRx book',[13,3,21,23],[1,11,9,27],1)
],26,58,'white'));
// Institutions — Figma: 945px desktop / 1469px mobile
const inst=(big,title,body,d,m)=>{
 const bg=big==='EMS'?[238,244,253]:big==='CO'?[11,31,58]:[26,85,213];
 const fg=big==='EMS'?'#111622':'#ffffff';
 const muted=big==='EMS'?'#5e6877':'#ffffff';
 const letter=big==='EMS'?'#1a55d5':'#ffffff';
 const html=inter(big,118,letter,900,'h3',.82)+inter(title,27,fg,800,'h3',1.15)+pj(body,16,muted,400,'p',1.45);
 return txt(html,d,m,1,bg,7,8);
};
sections.push(section([
 txt(pj('04 — FOR INSTITUTIONS',15,'#5e6877',800),[3,1,10,2],[1,1,9,3]),
 txt(inter('Bring ChartRx to<br>your program.',52,'#1a55d5'),[3,2,12,8],[1,3,9,10]),
 txt(pj('Built by a clinician who teaches. Used by students, programs and partners who care about real-world readiness.',19,'#111622',500),[13,4,21,8],[1,10,9,15]),
 inst('EDU','Universities & PA Programs','Cohort copies, guest lectures and curriculum support for your clinical-year students.',[3,10,9,21],[1,16,9,31]),
 inst('EMS','EMS Agencies','Guest lectures, training opportunities, documentation education and practical resources for EMS professionals.',[10,10,15,21],[1,32,9,47]),
 inst('CO','Corporate Partners','Partner with ChartRx to support the clinicians who use your products and services.',[16,10,22,21],[1,48,9,62]),
 shape([228,231,236],[3,22,22,24],[1,63,9,68],0,8),
 txt(pj('<strong style="font-size:20px">Ordering for a cohort?</strong><br><span style="color:#5e6877">Get institutional pricing for your PA program.</span>',18,'#111622',600,'p',1.25),[4,22,15,24],[2,64,8,67],1),
 txt(pj('<span style="color:#1a55d5;font-weight:800">Request a quote →</span>',16,'#1a55d5',800,'p',1.2,'right'),[18,23,21,24],[2,65,7,67],1)
],25,70,'white'));
// Free resource — Figma: 720px desktop / 669px mobile
sections.push(section([
 shape([238,244,253],[3,2,21,18],[1,1,9,35],0,18),
 txt(pj('FREE CLINICAL RESOURCE',14,'#1a55d5',700),[4,4,11,5],[2,3,8,4]),
 txt(inter('Clinical tools for<br>real-world practice.',50),[4,5,12,10],[2,4,8,10]),
 txt(pj('Download ready-to-use sheets for rotations and shifts, starting with the EM Pre-Round / Oral Presentation Sheet. Free.',18,'#111622',500),[4,10,12,14],[2,10,8,15]),
 linkbtn('Download the free sheet','/free-rounding-template-guides',[4,15,9,17],[2,30,8,32],2,'blue'),
 img('inside','EM Pre-Round / Oral Presentation Sheet',[15,4,20,17],[3,16,7,29],1)
],19,36,'white'));
// Reviews — Figma: 864px desktop / 808px mobile
const review=(quote,name,role,d,m)=>txt(pj(`<strong>${quote}</strong><br><br><span style="font-family:Inter;font-size:15px;font-weight:600">${name}${role?'<br>'+role:''}</span>`,19,'#111622',600,'p',1.45),d,m,1,[238,244,253],6,10);
sections.push(section([
 txt(pj('05 — WHAT CLINICIANS SAY',15,'#5e6877',800),[3,1,10,2],[1,1,9,3]),
 txt(inter('“ChartRx belongs in every white coat<br>pocket, from first rotation to final<br>decade of practice.”',52),[3,2,19,9],[1,3,9,14]),
 txt(pj('<strong>Dr. Kris Pyles-Sweet · Florida Board of Medicine Physician Assistant Council</strong>',16,'#111622',700),[3,10,18,12],[1,14,9,17]),
 linkbtn('Shop Books →','/books-guide',[18,10,21,12],[1,17,6,19],2,'blue'),
 review('“I wish I had this on my first day of clinical rotations, it would have eased so much of my anxiety!”','Madison Q.','',[3,14,7,20],[1,20,9,27]),
 review('“Reading ChartRx felt like having a conversation with a seasoned clinician acting as a mentor.”','M.K.','PA Educator',[8,14,12,20],[1,28,9,36]),
 review('“ChartRx My Clinical Year has value both as a practical reference during clinical rotations and as an educational resource for Clinical Year Bootcamp.”','Jodi H.','Thomas Jefferson University PA Program',[13,14,17,21],[1,37,9,47]),
 review('“The perfect pocket-sized reference for medical professionals!”','Ashley C.','',[18,14,22,20],[1,48,9,53]),
 txt(pj('ChartRx participates in the AAPA Member Discount Program, offering eligible members exclusive savings on practical clinical education resources.',14,'#5e6877',400),[3,21,19,22],[1,54,9,57])
],23,58,'white'));
// Closing CTA — Figma: 745px desktop / 622px mobile
sections.push(section([
 shape([26,85,213],[3,2,21,19],[1,2,9,37],0,18),
 txt(inter('Your Next Shift<br>Starts Here.',70,'#ffffff',900,'h2',1.05),[4,5,13,12],[2,4,8,11]),
 txt(pj('Walk into rotations prepared, with a guide from a PA who still works the floor.',17,'#ffffff',400),[4,12,13,15],[2,12,8,16]),
 linkbtn('Shop Books →','/books-guide',[4,15,8,17],[2,17,8,19],2,'white'),
 linkbtn('Look Inside the Book','/whats-inside',[9,15,14,17],[2,20,8,22],2,'whiteonblue'),
 img('collection','ChartRx collection',[15,4,20,18],[2,24,8,36],1)
],20,38,'white'));
// Footer approximation — native blocks only; Squarespace global footer still follows
sections.push(section([
 shape([7,21,41],[1,0,25,11],[1,0,9,25],0),
 img('logoWhite','ChartRx',[3,2,6,4],[1,2,4,4],1),
 txt(pj('Operated by TuroLife LLC · For PAs, By PAs. Practical clinical education guides bridging classroom learning and patient care.',15,'#ffffff',400),[3,5,9,9],[1,5,8,9],1),
 txt(pj('<strong>SHOP</strong><br>My Clinical Year<br>My PCR<br>Apparel',15,'#ffffff',400,'p',1.8),[11,3,14,9],[1,10,4,15],1),
 txt(pj('<strong>WORK WITH US</strong><br>Universities & EMS<br>Corporate Partners',15,'#ffffff',400,'p',1.8),[15,3,18,9],[5,10,9,15],1),
 txt(pj('<strong>CHARTRX</strong><br>About the founder<br>Contact<br>Instagram',15,'#ffffff',400,'p',1.8),[19,3,22,9],[1,16,5,21],1),
 txt(pj('© 2026 ChartRx / TuroLife LLC. All rights reserved.',14,'#93b4ff',400),[3,10,11,11],[1,22,7,24],1),
 txt(pj('Think Better. Chart Better.',14,'#93b4ff',400,'p',1.2,'right'),[18,10,22,11],[6,22,9,24],1)
],12,26,'black'));
window.__crxSections=sections;
// Validate grid coordinates before writing
const bad=[];
sections.forEach((s,si)=>s.fluidEngineContext.gridContents.forEach((g,bi)=>{
 for(const bp of ['desktop','mobile']){const l=g.layout[bp];if(l.start.y>l.end.y||l.start.x>l.end.x||l.end.y>s.fluidEngineContext.gridSettings.breakpointSettings[bp].rows-1)bad.push({si,bi,bp,start:l.start,end:l.end,text:(g.content.value.value?.html||g.content.value.value?.buttonText||g.content.value.definitionName||'').replace(/<[^>]+>/g,'').slice(0,80)})}
}));
window.__crxInvalid=bad;
if(bad.length){window.__crxBuild={status:'invalid',bad};throw new Error('invalid grid coordinates')}
// Write document
const doc=await (await fetch('/api/pages/by-collection-id/'+CID,{credentials:'same-origin'})).json();
window.__crxRegionId=doc.regions[0].id;
// region id was needed during section construction; if empty, patch all sections now
for(const s of sections)s.regionId=doc.regions[0].id;
doc.regions[0].sections=sections;
const body=JSON.stringify(doc);
async function put(c){return fetch('/api/pages/by-collection-id/'+CID+(c?'?crumb='+encodeURIComponent(c):''),{method:'PUT',credentials:'same-origin',headers:{'Content-Type':'application/json','Accept':'application/json'},body})}
let r=await put(),t=await r.text(),j=t?JSON.parse(t):{};
if(j.crumbFail&&j.crumb){r=await put(j.crumb);t=await r.text();j=t?JSON.parse(t):{}}
window.__crxBuild={status:'done',ok:!!j.regions,error:j.error||j.message||null,sections:j.regions?.[0]?.sections?.length,body:t.slice(0,300)};
}catch(e){window.__crxBuild={status:'error',error:String(e),stack:e.stack?.slice(0,500)}}
})();
