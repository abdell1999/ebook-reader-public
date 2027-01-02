import{p as M}from"./r8glNMJW.js";import{cX as O,b2 as I}from"./CRMAkFlU.js";const w={"image/jpeg":"jpg","image/png":"png","image/gif":"gif","image/webp":"webp","image/avif":"avif","image/svg+xml":"svg"},L=60,B=8*1024*1024,F=40*1024*1024,P=15e3,C=4,D=new Date(Date.UTC(2e3,0,1)),R=async t=>{const r=new AbortController,n=setTimeout(()=>r.abort(),P);try{const o=await I(t,{signal:r.signal});if(!o.ok)return null;const s=(o.headers.get("content-type")??"").split(";")[0].trim().toLowerCase();if(!w[s])return null;const l=await o.arrayBuffer();return l.byteLength>0&&l.byteLength<=B?{data:l,type:s}:null}catch{return null}finally{clearTimeout(n)}},a=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),h=t=>t.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,""),k=t=>{const r=M.sanitize(h(t.content),{USE_PROFILES:{html:!0},FORBID_TAGS:["style","form","input","button","select","textarea","iframe","video","audio","source"],FORBID_ATTR:["style","class","srcset","sizes","loading","name"],ALLOW_DATA_ATTR:!1,ALLOW_ARIA_ATTR:!1}),n=new DOMParser().parseFromString(r,"text/html"),o=`${t.url.split("#")[0]}#`;for(const s of n.querySelectorAll("a[href]")){const l=s.getAttribute("href");l.startsWith(o)&&s.setAttribute("href",l.slice(o.length-1))}return n},q=async(t,r)=>{const n=new Map,o=t.slice(0,L);let s=0,l=0;const u=async()=>{for(;s<o.length&&l<F;){const c=o[s++],f=await r(c).catch(()=>null);l+=f?.data.byteLength??0,n.set(c,f)}};return await Promise.all(Array.from({length:C},u)),new Map(o.flatMap(c=>n.get(c)?[[c,n.get(c)]]:[]))},z=`h1 { line-height: 1.2; margin: 0 0 0.4em; text-align: start; }
h2, h3 { line-height: 1.3; margin: 1.4em 0 0.5em; }
p { margin: 0 0 0.9em; }
img { max-width: 100%; height: auto; }
figure { margin: 1.2em 0; text-align: center; }
figcaption, .article-info, .article-source { font-size: 0.85em; opacity: 0.8; }
.article-info { margin-bottom: 1.8em; }
.article-source { margin-top: 2.5em; overflow-wrap: anywhere; }
blockquote { margin: 1em 0; padding-inline-start: 1em; border-inline-start: 3px solid; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; }
table { border-collapse: collapse; }
td, th { border: 1px solid; padding: 0.3em 0.5em; }
`,X="http://www.w3.org/1999/xhtml",y=(t,r,n)=>{const o=r?` xml:lang="${a(r)}" lang="${a(r)}"`:"";return`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="${X}" xmlns:epub="http://www.idpf.org/2007/ops"${o}>
<head><title>${a(t)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body>
${n}
</body>
</html>`},G=async(t,r=R)=>{const n=k(t),o=[...n.querySelectorAll("img")],s=o.map(e=>e.getAttribute("src")??""),l=[t.image??"",...s].filter(e=>/^https?:/i.test(e)),u=await q([...new Set(l)],r),c=new Map([...u].map(([e,i],g)=>[e,{...i,name:`images/${g+1}.${w[i.type]??"img"}`}]));o.forEach((e,i)=>{const g=c.get(s[i]);g?e.setAttribute("src",g.name):e.remove()});for(const e of n.querySelectorAll("li, p, figure"))!e.textContent?.trim()&&!e.querySelector("img, svg, hr, math")&&e.remove();const f=[...n.querySelectorAll("h2, h3")].filter(e=>e.textContent?.trim()).map((e,i)=>(e.id||(e.id=`section-${i+1}`),{id:e.id,title:e.textContent.trim().replace(/\s+/g," ")})),d=h(t.title),$=new XMLSerializer,b=[...n.body.childNodes].map(e=>$.serializeToString(e)).join("").replaceAll("&nbsp;","&#160;"),A=[...new Set([t.author,t.site,t.published].filter(Boolean))],T=y(d,t.language,`<h1>${a(d)}</h1>
<p class="article-info">${a(h(A.join(" · ")))}</p>
${b}
<p class="article-source"><a href="${a(t.url)}">${a(t.url)}</a></p>`),S=y(d,t.language,`<nav epub:type="toc"><ol>
<li><a href="article.xhtml">${a(d)}</a></li>
${f.map(e=>`<li><a href="article.xhtml#${a(encodeURI(e.id))}">${a(e.title)}</a></li>`).join(`
`)}
</ol></nav>`),E=t.image?c.get(t.image):void 0,p=(e,i)=>i?`
    <dc:${e}>${a(h(i))}</dc:${e}>`:"",v=[...c.values()].map((e,i)=>`
    <item id="image-${i+1}" href="${e.name}" media-type="${e.type}"${e===E?' properties="cover-image"':""}/>`),_=`<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="id">${a(t.url)}</dc:identifier>${p("title",d)}${p("creator",t.author)}${p("publisher",t.site)}${p("language",t.language)}${p("date",t.published)}${p("description",t.excerpt)}
    <dc:source>${a(t.url)}</dc:source>
    <meta property="dcterms:modified">${t.published??"2000-01-01"}T00:00:00Z</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="article" href="article.xhtml" media-type="application/xhtml+xml"/>
    <item id="style" href="style.css" media-type="text/css"/>${v.join("")}
  </manifest>
  <spine><itemref idref="article"/></spine>
</package>`,x=new O,m=(e,i,g=!1)=>x.file(e,i,{date:D,createFolders:!1,compression:g?"STORE":"DEFLATE"});m("mimetype","application/epub+zip",!0),m("META-INF/container.xml",`<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>`),m("OEBPS/content.opf",_),m("OEBPS/nav.xhtml",S),m("OEBPS/article.xhtml",T),m("OEBPS/style.css",z);for(const e of c.values())m(`OEBPS/${e.name}`,e.data,!0);return x.generateAsync({type:"arraybuffer"})};export{G as articleToEpub,R as loadWebImage};
