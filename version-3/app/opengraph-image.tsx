import { ImageResponse } from "next/og";
export const alt = "Build & Run — Your next website starts here.";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"center", padding:80, background:"linear-gradient(135deg,#0b1020,#183570)", color:"#ffffff" }}>
      <div style={{ display:"flex", alignItems:"center", fontSize:39, fontWeight:700, letterSpacing:-2 }}>build<span style={{color:"#65c7ff"}}>&amp;</span>run<span style={{color:"#65c7ff"}}>.</span></div>
      <div style={{ display:"flex", flexDirection:"column", fontSize:93, fontWeight:700, letterSpacing:-5, lineHeight:1.05, marginTop:45 }}>
        <span>Your next website</span><span style={{color:"#89d8ff"}}>starts here.</span>
      </div>
      <div style={{ fontSize:27, color:"#c3d5ef", marginTop:39 }}>buildandrun.net  •  Web design, development & hosting</div>
    </div>, size,
  );
}
