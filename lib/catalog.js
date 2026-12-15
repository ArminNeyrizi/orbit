export const products = [
{id:'chatgpt',name:'ChatGPT Plus',brand:'OpenAI',category:'هوش مصنوعی',glyph:'◎',color:'#b8e3d2',price:3900000,description:'دستیار عمومی، تحلیل فایل و تولید محتوا',jobs:['general','research','write'],kind:'پلن ارائه‌دهنده'},
{id:'claude',name:'Claude Pro',brand:'Anthropic',category:'هوش مصنوعی',glyph:'✳',color:'#f9d1b3',price:4200000,description:'نگارش حرفه‌ای و تحلیل اسناد طولانی',jobs:['write','code','research'],kind:'پلن ارائه‌دهنده'},
{id:'orbit-ai',name:'Orbit AI',brand:'Orbit',category:'هوش مصنوعی',glyph:'✧',color:'#c6b8ff',price:490000,description:'اعتبار چندمدلی در فضای کار اوربیت',jobs:['general','code','research','write'],kind:'اعتبار پلتفرم'},
{id:'cursor',name:'Cursor Pro',brand:'Cursor',category:'برنامه‌نویسی',glyph:'◈',color:'#e4e6ec',price:3900000,description:'محیط توسعه و برنامه‌نویسی با هوش مصنوعی',jobs:['code'],kind:'پلن ارائه‌دهنده'},
{id:'canva',name:'Canva Pro',brand:'Canva',category:'طراحی',glyph:'C',color:'#a9e3f0',price:1250000,description:'طراحی گرافیک و تولید محتوای بصری',jobs:['design','write'],kind:'پلن ارائه‌دهنده'},
{id:'notion',name:'Notion Plus',brand:'Notion',category:'بهره‌وری',glyph:'N',color:'#eeeff2',price:1900000,description:'مدیریت دانش، مستندسازی و پروژه',jobs:['work'],kind:'پلن ارائه‌دهنده'},
{id:'perplexity',name:'Perplexity Pro',brand:'Perplexity',category:'هوش مصنوعی',glyph:'✥',color:'#aee7e3',price:3900000,description:'جست‌وجو و پژوهش مبتنی بر منابع',jobs:['research'],kind:'پلن ارائه‌دهنده'},
{id:'spotify',name:'Spotify Premium',brand:'Spotify',category:'سرگرمی',glyph:'≋',color:'#b2efc4',price:680000,description:'موسیقی و پادکست',jobs:['fun'],kind:'پلن ارائه‌دهنده'},
{id:'gemini',name:'Google AI Pro',brand:'Google',category:'هوش مصنوعی',glyph:'✦',color:'#c2d7ff',price:3800000,description:'دستیار هوش مصنوعی و ابزارهای خلاقیت',jobs:['general','research','write'],kind:'پلن ارائه‌دهنده'},
{id:'figma',name:'Figma Professional',brand:'Figma',category:'طراحی',glyph:'F',color:'#f6c3d6',price:2800000,description:'طراحی رابط و همکاری تیمی',jobs:['design','work'],kind:'پلن ارائه‌دهنده'},
{id:'github',name:'GitHub Copilot Pro',brand:'GitHub',category:'برنامه‌نویسی',glyph:'⌘',color:'#ddd5fa',price:1950000,description:'دستیار کدنویسی در محیط توسعه',jobs:['code'],kind:'پلن ارائه‌دهنده'},
{id:'adobe',name:'Adobe Creative Cloud',brand:'Adobe',category:'طراحی',glyph:'A',color:'#ffd0d0',price:5900000,description:'مجموعه ابزارهای حرفه‌ای خلاقیت',jobs:['design'],kind:'پلن ارائه‌دهنده'}
];
export const jobs=[['general','دستیار عمومی'],['code','برنامه‌نویسی'],['research','پژوهش'],['design','طراحی'],['write','تولید محتوا'],['work','مدیریت و بهره‌وری'],['fun','سرگرمی']];
export const getProduct=id=>products.find(p=>p.id===id);
export function validIds(ids){return Array.isArray(ids)?[...new Set(ids.filter(id=>typeof id==='string'&&getProduct(id)))]:[];}
export const total=ids=>validIds(ids).reduce((sum,id)=>sum+getProduct(id).price,0);
export function recommend(job,budget){if(!Number.isFinite(budget)||budget<0)return [];let remain=budget;const out=[];for(const p of products.filter(x=>x.jobs.includes(job)&&x.price<=budget).sort((a,b)=>a.price-b.price)){if(out.length===3)break;if(p.price<=remain){out.push(p);remain-=p.price;}}return out;}
export function demoCheckout(subs,cart){const next=Array.isArray(subs)?subs.map(x=>({...x})):[];for(const id of validIds(cart)){const old=next.find(x=>x.id===id);if(old)old.days+=30;else next.push({id,days:30,remind:false});}return next;}
export function safeSubscriptions(value){if(!Array.isArray(value))return [];const seen=new Set(),out=[];for(const x of value){if(!x||typeof x.id!=='string'||!getProduct(x.id)||seen.has(x.id)||!Number.isFinite(x.days)||x.days<0)continue;seen.add(x.id);out.push({id:x.id,days:Math.min(3650,Math.floor(x.days)),remind:!!x.remind});}return out;}
