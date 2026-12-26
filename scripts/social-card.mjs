import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import sharp from "sharp";
const portrait = await sharp("public/kishan-sakariya.webp").resize(440,440).png().toBuffer();
const imageSrc = "data:image/png;base64," + portrait.toString("base64");
const style = (value={})=>({display:"flex", ...value});
const element = h("div",{style:style({height:"100%",width:"100%",background:"#0b0c17",color:"#f4f3fb",fontFamily:"sans-serif",padding:62,flexDirection:"row",alignItems:"center",justifyContent:"space-between"})},
  h("div",{style:style({width:660,flexDirection:"column",gap:20})},
    h("div",{style:style({color:"#b2a0ff",fontSize:24,fontWeight:700})},"SOFTWARE ENGINEER"),
    h("div",{style:style({fontWeight:800,fontSize:66,letterSpacing:-3,lineHeight:1.1,flexWrap:"wrap"})},h("span",null,"Kishan "),h("span",{style:{color:"#b2a0ff",marginLeft:12}},"Sakariya.")),
    h("div",{style:style({fontSize:41,fontWeight:700,lineHeight:1.2,flexDirection:"column"})},h("span",null,"Building scalable,"),h("span",null,"production-grade systems.")),
    h("div",{style:style({fontSize:23,color:"#80e5dc",marginTop:12})},"Backend Systems · Microservices · Generative AI"),
    h("div",{style:style({fontSize:19,color:"#a3a6ba",marginTop:16})},"kishan-sakariya-portfolio.vercel.app")),
  h("div",{style:style({borderRadius:30,padding:7,background:"#a894ff",boxShadow:"0 0 36px #8765ff55",width:356,height:356})},
    h("img",{src:imageSrc,width:342,height:342,style:{borderRadius:24,objectFit:"cover"}}))
);
const response=new ImageResponse(element,{width:1200,height:630});
const png=Buffer.from(await response.arrayBuffer());
await sharp(png).jpeg({quality:88,mozjpeg:true}).toFile("public/social-card.jpg");
