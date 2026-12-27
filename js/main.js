(function(){
"use strict";
const root=document.documentElement;
const toast=document.querySelector("[data-toast]");
let toastTimer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("is-visible"),2600)}
let savedTheme="dark";try{savedTheme=localStorage.getItem("nox-theme")||"dark"}catch(e){}
function setTheme(theme){root.dataset.theme=theme;try{localStorage.setItem("nox-theme",theme)}catch(e){}const icon=document.querySelector("[data-theme-icon]");if(icon)icon.textContent=theme==="dark"?"☾":"☀";const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==="dark"?"#09090d":"#f7f6f9"}
setTheme(savedTheme);
document.querySelectorAll("[data-theme-toggle]").forEach(button=>button.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark")));
const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".primary-nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"بستن منو":"باز کردن منو")});nav.addEventListener("click",event=>{if(event.target.closest("a")){nav.classList.remove("is-open");menuButton.setAttribute("aria-expanded","false")}})}
document.querySelectorAll("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{const value=button.getAttribute("data-copy")||"";try{await navigator.clipboard.writeText(value);notify("اطلاعات تماس کپی شد.")}catch(e){notify("کپی خودکار در این مرورگر در دسترس نیست؛ متن: "+value)}}));
const filterButtons=[...document.querySelectorAll("[data-filter]")],portfolioItems=[...document.querySelectorAll("[data-category]")];
filterButtons.forEach(button=>button.addEventListener("click",()=>{const filter=button.dataset.filter;filterButtons.forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active))});portfolioItems.forEach(item=>{item.hidden=filter!=="all"&&item.dataset.category!==filter})}));
const calc=document.querySelector("[data-calculator]");
if(calc){
 const service=calc.querySelector("[data-calc-service]"),plan=calc.querySelector("[data-calc-plan]"),pages=calc.querySelector("[data-calc-pages]"),volume=calc.querySelector("[data-calc-volume]"),complexity=calc.querySelector("[data-calc-complexity]"),estimate=calc.querySelector("[data-estimate]"),note=calc.querySelector("[data-estimate-note]"),webFields=calc.querySelector("[data-website-fields]"),volumeFields=calc.querySelector("[data-volume-fields]"),servicePlanWrap=calc.querySelector("[data-service-plan-wrap]"),servicePlan=calc.querySelector("[data-service-plan]");
 const fmt=n=>new Intl.NumberFormat("fa-IR").format(Math.round(n*10)/10);
 const ranges={website:{starter:[14,20],pro:[28,42],custom:[55,85]},brand:{starter:[3,6],standard:[7,12],full:[15,24]},social:{starter:[8,12],growth:[14,22],full:[24,35]},video:{starter:[.8,1.8],advanced:[2,4.5]},motion:{starter:[3,7],advanced:[8,16]},banner:{single:[.35,.8],pack:[1.5,3.5]},ads:{monthly:[8,15]},support:{basic:[2,4],extended:[5,10]}};
 const tierOptions={brand:[["starter","لوگوی پایه"],["standard","هویت بصری استاندارد"],["full","هویت بصری کامل"]],social:[["starter","پایه"],["growth","رشد"],["full","کامل"]],video:[["starter","تدوین ساده"],["advanced","تدوین پیشرفته"]],motion:[["starter","موشن ساده"],["advanced","موشن پیچیده"]],banner:[["single","هر طرح"],["pack","بسته ۵ طرح"]],ads:[["monthly","مدیریت ماهانه"]],support:[["basic","پشتیبانی پایه"],["extended","پشتیبانی توسعه‌یافته"]]};
 function update(){
  const type=service.value,scale=Number(complexity.value||1),qty=Math.max(1,Math.min(100,Number(volume?.value||1)));let low=0,high=0,description="";
  if(type==="website"){
   const selected=plan.value||"pro",base=ranges.website[selected];low=base[0];high=base[1];const extra=Math.max(0,Math.min(40,Number(pages.value||1))-({starter:4,pro:8,custom:12}[selected]));low+=extra*1.2;high+=extra*2;
   const extras={shop:[8,15],cms:[4,8],booking:[3,6],payment:[2,4]};calc.querySelectorAll("[data-calc-extra]:checked").forEach(box=>{low+=extras[box.value][0];high+=extras[box.value][1]});
   description="پلن "+({starter:"اقتصادی",pro:"حرفه‌ای",custom:"اختصاصی"}[selected])+"؛ "+fmt(Number(pages.value||1))+" صفحه";
  }else{
   const selectedTier=servicePlan?.value||Object.keys(ranges[type])[0];const base=ranges[type][selectedTier]||Object.values(ranges[type])[0];low=base[0];high=base[1];
   if(type==="banner"&&selectedTier==="single"){low*=qty;high*=qty;description=fmt(qty)+" طرح"}
   else if(type==="video"||type==="motion"){low*=qty;high*=qty;description=fmt(qty)+(type==="video"?" ویدئو":" خروجی موشن")}
   else if(type==="ads"){low+=3;high+=6;description="ماه اول شامل راه‌اندازی ۳ تا ۶ میلیون تومان؛ بودجه رسانه جداست"}
   else if(type==="social")description="تعرفه ماهانه با محدوده خروجی پلن انتخابی";
   else if(type==="support")description="تعرفه ماهانه پشتیبانی در محدوده قرارداد";
   else if(type==="banner")description="بسته ۵ طرح تبلیغاتی";
   else if(type==="brand")description="دامنه اقلام تحویلی بر اساس سطح انتخابی";
  }
  low*=scale;high*=scale;estimate.textContent=fmt(low)+" تا "+fmt(high)+" میلیون تومان";note.textContent=description+" · پیچیدگی "+(scale===1?"ساده":scale===1.2?"متوسط":"زیاد");const link=calc.querySelector("[data-estimate-link]");if(link){const params=new URLSearchParams({service:type,plan:plan?.value||"",pages:pages?.value||"",volume:volume?.value||"",complexity:String(scale),estimate:estimate.textContent,estimateNote:description});link.href="contact.html?"+params.toString()}
 }
 function updateFields(){const type=service.value,website=type==="website",options=tierOptions[type]||[];webFields.hidden=!website;servicePlanWrap.hidden=website||!options.length;volumeFields.hidden=website||!["video","motion","banner"].includes(type);if(options.length){const previous=servicePlan.value;servicePlan.innerHTML=options.map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join("");if(options.some(item=>item[0]===previous))servicePlan.value=previous}update()}
 [service,plan,pages,volume,complexity,servicePlan].forEach(el=>el&&el.addEventListener("input",update));calc.querySelectorAll("[data-calc-extra]").forEach(el=>el.addEventListener("change",update));service.addEventListener("change",updateFields);servicePlan?.addEventListener("change",update);updateFields();
}
const form=document.querySelector("[data-inquiry-form]");
if(form){
 let step=1;const panels=[...form.querySelectorAll("[data-step]")],progress=form.querySelector("[data-progress-bar]"),label=form.querySelector("[data-step-label]"),feedback=form.querySelector("[data-form-feedback]");
 function showStep(next){step=next;panels.forEach(panel=>panel.hidden=Number(panel.dataset.step)!==step);progress.style.width=step===1?"50%":"100%";label.textContent=step===1?"مرحله ۱ از ۲ · مشخصات و نوع خدمت":"مرحله ۲ از ۲ · جزئیات پروژه";feedback.textContent="";if(step===2)form.querySelector('[name="budget"]').focus()}
 form.querySelector("[data-next]").addEventListener("click",()=>{const required=[...panels[0].querySelectorAll("[required]")];const invalid=required.find(el=>!el.checkValidity());if(invalid){invalid.reportValidity();return}showStep(2)});
 form.querySelector("[data-back]").addEventListener("click",()=>showStep(1));
 form.addEventListener("submit",async event=>{event.preventDefault();const data=new FormData(form);const fields=[["درخواست جدید همکاری با NOX",""],["نام",data.get("name")],["کسب‌وکار",data.get("business")],["راه ارتباطی",data.get("reply")],["خدمت",data.get("service")],["بودجه",data.get("budget")],["زمان موردنظر",data.get("timeline")],["توضیحات",data.get("details")]];const message=fields.map(([key,value])=>value===""?key:key+": "+(value||"ثبت نشده")).join("\n");const baleUrl="https://ble.ir/mrmaju";let copied=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(message);copied=true}}catch(error){}if(!copied){const helper=document.createElement("textarea");helper.value=message;helper.setAttribute("readonly","");helper.style.position="fixed";helper.style.opacity="0";document.body.appendChild(helper);helper.select();try{copied=document.execCommand("copy")}catch(error){}helper.remove()}if(copied){feedback.textContent="متن درخواست کپی شد. گفت‌وگوی بله باز می‌شود؛ متن را در چت @mrmaju جای‌گذاری و ارسال کن."}else{feedback.textContent="کپی خودکار ممکن نشد. گفت‌وگوی بله باز می‌شود؛ اطلاعات فرم را پیش از خروج کپی کن."}notify(copied?"متن درخواست کپی شد. در بله جای‌گذاری و ارسال کن.":"کپی خودکار انجام نشد.");window.location.assign(baleUrl)});
 const params=new URLSearchParams(location.search);const requested=params.get("service");const serviceNames={website:"طراحی وب‌سایت",brand:"لوگو و هویت بصری",social:"مدیریت شبکه‌های اجتماعی",video:"تدوین ویدئو",motion:"موشن‌گرافیک",banner:"بنر و محتوای تبلیغاتی",ads:"مدیریت تبلیغات دیجیتال",support:"پشتیبانی وب‌سایت"};if(serviceNames[requested])form.querySelector('[name="service"]').value=serviceNames[requested];const estimate=params.get("estimate");const estimateNote=params.get("estimateNote");if(estimate){const details=form.querySelector('[name="details"]');details.value="برآورد اولیه از محاسبه‌گر NOX: "+estimate+(estimateNote?" ("+estimateNote+")":"")+(params.get("plan")?"؛ پلن: "+params.get("plan"):"")+(params.get("pages")?"؛ تعداد صفحات: "+params.get("pages"):"")+".\n\nنیازهای تکمیلی: ";}
}
})();