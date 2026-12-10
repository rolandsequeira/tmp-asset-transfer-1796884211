(async()=>{
window.__crxBuild={status:'running'};
try{
const CID='6b1a3f448b986031da69185a',WID='6a428af94024a45910ecb90b';
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n))).map(b=>b.toString(16).padStart(2,'0')).join('');
const cdn=(id,file)=>`https://images.squarespace-cdn.com/content/v1/${WID}/${id}/${file}`;
const IMG={
 cover:cdn('c5eb7c15-0fee-4959-ba97-c8e7fa55cec5','Untitled+-+October+19%2C+2026+at+16.03.30-1.png'),
 spread:cdn('fad4adfd-9df4-47a5-a74c-85016da3380d','Untitled+-+October+10%2C+2026+at+05.35.56.png'),
 inside:cdn('5138d8f4-529d-409e-97d4-668f471c9e8f','Untitled+-+October+19%2C+2026+at+16.03.30-1+%281%29+copy.png'),
 pcr:cdn('b50e0c73-645e-4de5-b760-3f5df2828d7f','Untitled+-+October+10%2C+2026+at+05.35.56+copy.png'),
 ems:cdn('9db10883-b0d3-4d63-b3dd-87ea530d5309','Untitled+-+October+10%2C+2026+at+05.35.56.png'),
 founder:cdn('db05ed8a-2162-476c-a265-7fa5b2302017','IMG_1379.PNG')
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
const cont=()=>({backgroundEnabled:false,stretchedToFill:false});
function block(id,layout,content){return {layout,content:{value:{id,type:1337,...content}}}}
function txt(html,d,m,z=1){
 const id=hex(10);return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.html',value:{engine:'wysiwyg',source:html,html,textAttributes:[],animations:[],breakpointOverrides:{},transforms:tr(),containerStyles:cont()},containerStyles:cont()})};
}
function btn(label,url,d,m,z=2,variant='primary'){
 const id=hex(10);return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.button',value:{buttonText:label,buttonLink:url,newWindow:false,buttonAlignment:'center',buttonSize:'medium',buttonVariant:variant,containerStyles:{stretchedToFill:true},transforms:tr(),animations:[],breakpointOverrides:{}},containerStyles:cont()})};
}
function img(key,alt,d,m,z=1){
 const id=hex(10),assetUrl=IMG[key];const br={topLeft:{unit:'px',value:0},topRight:{unit:'px',value:0},bottomLeft:{unit:'px',value:0},bottomRight:{unit:'px',value:0}};
 return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.imageFluid',value:{assetUrl,imageId:ids[key],layout:'caption-below',linkTo:'',imageLink:'image',buttonText:'',lightbox:false,lightboxTheme:'dark',stretch:false,description:{source:'',engine:'wysiwyg',html:''},title:{source:'',engine:'wysiwyg',html:''},subtitle:{source:'',engine:'wysiwyg',html:''},designLayout:'fluid',imagePosition:'center',combinationAnimation:'site-default',individualImageAnimation:'site-default',individualTextAnimation:'site-default',imageCropType:'css_styles',borderRadii:br,imageOverlay:{enabled:false,color:{type:'THEME_COLOR'},blendMode:'normal'},imageEffect:{type:'none'},containerStyles:{backgroundEnabled:false,stretchedToFill:true},altText:alt,animations:[],breakpointOverrides:{},transforms:tr()},containerStyles:cont()})};
}
function prod(d,m,z=2){
 const id=hex(10);return {id,obj:block(id,{desktop:lay(...d,z),mobile:lay(...m,z)},{definitionName:'website.components.product',value:{alignment:'left',showTitle:true,showBuyButton:true,showQuantity:true,showPrice:true,showExcerpt:false,showImage:false,productId:'6a429a1b7d679361b81c4ccc',productQuickViewEnabled:false,addToCartButtonVariant:'primary',animations:[],breakpointOverrides:{},transforms:tr()},containerStyles:cont()})};
}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const pj=(txt,fs=16,color='#111622',weight=500,tag='p',lh=1.45,align='left')=>`<${tag} style="white-space:pre-wrap;font-family:'Plus Jakarta Sans',Inter,Arial,sans-serif;font-size:${fs}px;line-height:${lh};color:${color};font-weight:${weight};text-align:${align}">${txt}</${tag}>`;
const inter=(txt,fs=54,color='#111622',weight=800,tag='h2',lh=1.12)=>pj(txt,fs,color,weight,tag,lh);
function section(blocks,rows,mobileRows,theme='light'){
 const id=hex(12),fid=hex(12),pid=hex(12),regionId=window.__crxRegionId;
 return {sectionName:'FLUID_ENGINE',id,isCloneable:false,styles:{backgroundWidth:'background-width--full-bleed',imageOverlayOpacity:.15,sectionHeight:'section-height--medium',customSectionHeight:10,horizontalAlignment:'horizontal-alignment--center',verticalAlignment:'vertical-alignment--middle',contentWidth:'content-width--wide',customContentWidth:60,sectionTheme:theme,sectionAnimation:'none',backgroundMode:'image'},sourceType:'blank',regionId,parentSectionId:pid,fluidEngineContext:{id:fid,gridSettings:{rowGap:{unit:'px',value:11},columnGap:{unit:'px',value:11},rowStretch:false,breakpointSettings:{mobile:{rows:mobileRows,columns:8,rowSize:{unit:'vw',value:6}},desktop:{rows,columns:24,rowSize:{unit:'vw',value:2}}}},gridContents:blocks.map(b=>b.obj)},childrenEstimatedLayouts:blocks.map(b=>({refId:b.id,breakpointLayouts:[{breakpointId:'system_desktop',width:{unit:'px',value:500}},{breakpointId:'system_mobile',width:{unit:'px',value:300}}]}))};
}
const arr=a=>a.map(x=>x);
const sections=[];
// Hero
sections.push(section([
 txt(pj('CLINICAL EDUCATION COMPANY',15,'#111622',800,'p',1.2),[2,2,11,3],[1,1,9,3]),
 txt(inter('Think Better.<br>Chart Better.',88,'#111622',900,'h1',1.03),[2,3,12,10],[1,3,9,12]),
 txt(pj('Pocket-sized clinical education guides created by a practicing emergency medicine physician assistant and university educator—built to bridge classroom knowledge and real-world patient care.',20,'#111622',500,'p',1.45),[2,10,12,14],[1,12,9,18]),
 btn('Shop Books →','/books-guide',[2,15,6,17],[1,19,5,21]),
 btn('Look Inside the Book','/whats-inside',[7,15,12,17],[5,19,9,21],2,'secondary'),
 img('cover','ChartRx My Clinical Year',[14,2,24,20],[1,22,9,40]),
 img('founder','Justin G. Joffe',[2,20,4,23],[1,41,3,44]),
 txt(pj('<strong>Justin G. Joffe</strong><br>Emergency Medicine PA · University Educator',18,'#0b1220',700,'p',1.35),[4,20,12,23],[3,41,9,46])
],24,47,'light'));
// Founder
const cred=(t,d,m)=>txt(pj(`<strong>${t[0]}</strong><br><span style="color:#3e4756;font-size:16px;font-weight:500">${t[1]}</span>`,26,'#0b1220',800,'p',1.3),d,m);
sections.push(section([
 txt(pj('01 — THE FOUNDER',15,'#5e6877',800),[2,2,9,3],[1,1,9,3]),
 txt(inter('Built by a Clinician.<br>Driven by Education.',52),[2,3,11,8],[1,3,9,10]),
 txt(pj('Created by Justin G. Joffe, an emergency medicine PA who still practices and teaches.',18,'#111622',500),[2,9,11,12],[1,10,9,14]),
 txt(pj('<span style="color:#1a55d5;font-weight:800">Meet the founder →</span>',16,'#1a55d5',800),[2,13,9,14],[1,14,7,16]),
 cred(['DMSc','Doctor of Medical Science'],[12,4,15,7],[1,17,5,21]),
 cred(['PA-C','Certified Physician Assistant'],[16,4,19,7],[5,17,9,21]),
 cred(['CAQ-EM','Certificate of Added Qualifications, Emergency Medicine'],[20,4,25,8],[1,21,5,26]),
 cred(['PHPE','Prehospital Physician Extender'],[12,9,15,12],[5,21,9,25]),
 cred(['Educator','Adjunct professor teaching undergraduate and graduate courses'],[16,9,19,13],[1,26,5,31]),
 cred(['Published Author','Peer-Reviewed EMTALA & Healthcare Policy'],[20,9,25,13],[5,26,9,31])
],16,34,'light'));
// Book / product
sections.push(section([
 txt(pj('02 — THE BOOK',15,'#5e6877',800),[2,2,9,3],[1,1,9,3]),
 txt(inter('Practical guides built for<br>rotations and real shifts.',50),[2,3,14,8],[1,3,9,10]),
 txt(pj('Not a board review book.<br>Not another textbook.',18,'#111622',500),[2,8,12,11],[1,10,9,14]),
 img('cover','ChartRx My Clinical Year book',[14,6,24,27],[1,14,9,29]),
 prod([2,12,13,27],[1,29,9,43])
],29,45,'bright'));
// Inside book
sections.push(section([
 txt(pj('03 — INSIDE THE BOOK',15,'#5e6877',800),[2,2,9,3],[1,1,9,3]),
 txt(inter('Built to be used on shift,<br>not shelved.',50),[2,3,13,8],[1,3,9,10]),
 txt(pj('<strong style="color:#1a55d5">1</strong>&nbsp; Over-documentation vs. a stronger approach<br><strong style="color:#1a55d5">2</strong>&nbsp; Clinical Pills<br><strong style="color:#1a55d5">3</strong>&nbsp; Plain-language teaching you can read between patients',16,'#111622',700,'p',1.9),[2,9,13,14],[1,11,9,18]),
 txt(pj('<em>“Complete does not always mean useful.”</em><br><span style="font-size:15px;color:#5e6877;font-weight:400">From the Clinical Pills, Part II</span>',23,'#111622',700),[2,15,13,19],[1,19,9,24]),
 txt(pj('<strong>Short “Clinical Pills”, side-by-side comparisons and real examples you can read between patients.</strong>',19,'#111622',600),[2,20,13,24],[1,25,9,31]),
 txt(pj('Clinical rotations&nbsp;&nbsp;·&nbsp;&nbsp;Documentation&nbsp;&nbsp;·&nbsp;&nbsp;Workflow&nbsp;&nbsp;·&nbsp;&nbsp;Clinical reasoning',15,'#111622',600),[2,24,13,26],[1,31,9,34]),
 btn('Look Inside the Book','/whats-inside',[2,26,7,28],[1,35,5,37]),
 img('spread','Inside the ChartRx book',[14,4,24,26],[1,38,9,55])
],29,57,'light'));
// Institutions
const inst=(big,title,body,d,m,color)=>[
 txt(inter(big,82,color,900,'h3',1),d.map((v,i)=>i==1?v-1:i),m.map((v,i)=>i==1?v-1:i)),
 txt(inter(title,26,color==='#ffffff'?'#ffffff':'#111622',800,'h3',1.15),[d[0],d[1]+2,d[2],d[1]+4],[m[0],m[1]+2,m[2],m[1]+5]),
 txt(pj(body,16,color==='#ffffff'?'#ffffff':'#5e6877',400),[d[0],d[1]+4,d[2],d[3]],[m[0],m[1]+5,m[2],m[3]])
];
sections.push(section([
 txt(pj('04 — FOR INSTITUTIONS',15,'#5e6877',800),[2,2,10,3],[1,1,9,3]),
 txt(inter('Bring ChartRx to<br>your program.',50,'#1a55d5'),[2,3,14,8],[1,3,9,10]),
 txt(pj('Built by a clinician who teaches. Used by students, programs and partners who care about real-world readiness.',19,'#111622',500),[2,8,15,11],[1,10,9,15]),
 ...inst('EDU','Universities & PA Programs','Cohort copies, guest lectures and curriculum support for your clinical-year students.',[2,13,9,21],[1,16,9,28],'#1a55d5'),
 ...inst('EMS','EMS Agencies','Guest lectures, training opportunities, documentation education and practical resources for EMS professionals.',[10,13,17,21],[1,29,9,42],'#1a55d5'),
 ...inst('CO','Corporate Partners','Partner with ChartRx to support the clinicians who use your products and services.',[18,13,25,21],[1,43,9,56],'#1a55d5'),
 txt(pj('<strong style="font-size:20px">Ordering for a cohort?</strong><br><span style="color:#5e6877">Get institutional pricing for your PA program.</span>',18,'#111622',600),[2,22,14,25],[1,57,9,61]),
 txt(pj('<span style="color:#1a55d5;font-weight:800">Request a quote →</span>',16,'#1a55d5',800),[18,23,25,25],[1,61,7,63])
],26,65,'light'));
// Free resource
sections.push(section([
 txt(pj('FREE CLINICAL RESOURCE',14,'#1a55d5',700),[2,3,10,4],[1,1,9,3]),
 txt(inter('Clinical tools for<br>real-world practice.',46),[2,4,12,9],[1,3,9,10]),
 txt(pj('Download ready-to-use sheets for rotations and shifts, starting with the EM Pre-Round / Oral Presentation Sheet. Free.',18,'#111622',500),[2,10,12,14],[1,10,9,16]),
 btn('Download the free sheet','/free-rounding-template-guides',[2,15,8,17],[1,17,6,19]),
 img('inside','Clinical resource preview',[14,2,24,18],[1,20,9,34])
],19,36,'bright'));
// Reviews
const review=(quote,name,role,d,m)=>txt(pj(`<strong>${quote}</strong><br><br><span style="font-family:Inter;font-size:15px;font-weight:600">${name}${role?'<br>'+role:''}</span>`,18,'#111622',600,'p',1.45),d,m);
sections.push(section([
 txt(pj('05 — WHAT CLINICIANS SAY',15,'#5e6877',800),[2,2,10,3],[1,1,9,3]),
 txt(inter('“ChartRx belongs in every white coat<br>pocket, from first rotation to final<br>decade of practice.”',48),[2,3,17,10],[1,3,9,14]),
 txt(pj('<strong>Dr. Kris Pyles-Sweet · Florida Board of Medicine Physician Assistant Council</strong>',16,'#111622',700),[2,11,17,13],[1,14,9,17]),
 btn('Shop Books →','/books-guide',[18,11,22,13],[1,17,5,19]),
 review('“I wish I had this on my first day of clinical rotations, it would have eased so much of my anxiety!”','Madison Q.','',[2,15,8,20],[1,20,9,27]),
 review('“Reading ChartRx felt like having a conversation with a seasoned clinician acting as a mentor.”','M.K.','PA Educator',[9,15,15,20],[1,28,9,35]),
 review('“ChartRx My Clinical Year has value both as a practical reference during clinical rotations and as an educational resource for Clinical Year Bootcamp.”','Jodi H.','Thomas Jefferson University PA Program',[16,15,22,21],[1,36,9,45]),
 review('“The perfect pocket-sized reference for medical professionals!”','Ashley C.','',[2,21,8,25],[1,46,9,51]),
 txt(pj('ChartRx participates in the AAPA Member Discount Program, offering eligible members exclusive savings on practical clinical education resources.',14,'#5e6877',400),[2,26,22,28],[1,52,9,55])
],29,57,'light'));
// Closing CTA
sections.push(section([
 txt(inter('Your Next Shift<br>Starts Here.',64,'#ffffff',900,'h2',1.05),[2,4,13,10],[1,3,9,11]),
 txt(pj('Walk into rotations prepared, with a guide from a PA who still works the floor.',17,'#ffffff',400),[2,11,13,14],[1,11,9,15]),
 btn('Shop Books →','/books-guide',[2,15,6,17],[1,16,5,18],2,'secondary'),
 btn('Look Inside the Book','/whats-inside',[7,15,12,17],[1,19,6,21],2,'tertiary'),
 img('cover','ChartRx My Clinical Year',[14,3,18,18],[1,22,4,36]),
 img('pcr','ChartRx My PCR',[17,4,21,18],[4,22,7,36]),
 img('ems','ChartRx My EMS Report',[20,3,24,18],[6,22,9,36])
],20,38,'dark'));
window.__crxSections=sections;
// Validate grid coordinates before writing
const bad=[];
sections.forEach((s,si)=>s.fluidEngineContext.gridContents.forEach((g,bi)=>{
 for(const bp of ['desktop','mobile']){const l=g.layout[bp];if(l.start.y>l.end.y||l.start.x>l.end.x)bad.push({si,bi,bp,start:l.start,end:l.end,text:(g.content.value.value?.html||g.content.value.value?.buttonText||g.content.value.definitionName||'').replace(/<[^>]+>/g,'').slice(0,80)})}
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
