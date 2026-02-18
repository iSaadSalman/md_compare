
"use client";
import { useRef, useState, useEffect } from "react";
import { marked } from "marked";
import { diffLines } from "diff";

type Mode = "raw" | "rendered";

function Panel({ title, text, setText, mode, syncRef }:{
  title:string; text:string; setText:(v:string)=>void; mode:Mode; syncRef: any;
}) {
  const ref = useRef<HTMLDivElement>(null);
useEffect(()=>{
  syncRef.current.push(ref)
  return () => {
    syncRef.current = syncRef.current.filter(r => r !== ref)
  }
},[])
  return (
    <div className="panel">
      <div className="panel-head">
        <div>{title}</div>
        {/* <div className="toggle">
          <button className={mode==="raw"?"active":""} onClick={()=>setMode("raw")}>Raw</button>
          <button className={mode==="rendered"?"active":""} onClick={()=>setMode("rendered")}>Rendered</button>
        </div> */}
      </div>
      {mode==="raw" ? (
        <div className="editor">
          <textarea value={text} onChange={e=>setText(e.target.value)} />
        </div>
      ) : (
        <div className="preview" dangerouslySetInnerHTML={{__html: marked.parse(text)}} ref={ref} />
      )}
    </div>
  );
}

export default function Page(){
  const [left, setLeft] = useState("# Left\n");
  const [right, setRight] = useState("# Right\n");
  // const [modeL, setModeL] = useState<Mode>("raw");
  // const [modeR, setModeR] = useState<Mode>("raw");
  const [mode, setMode] = useState<Mode>("raw");
  const [compare, setCompare] = useState(false);
  const [sync, setSync] = useState(true);
  const scrollRefs = useRef<any[]>([]);

  useEffect(()=>{
    if (!sync) return;
    const [a,b] = scrollRefs.current;
    if (!a || !b) return;
    const ha = a.current, hb = b.current;
    if (!ha || !hb) return;
    const onScroll = (src:any, dst:any)=>{
      const ratio = src.scrollTop / (src.scrollHeight - src.clientHeight || 1);
      dst.scrollTop = ratio * (dst.scrollHeight - dst.clientHeight);
    };
    const sa = ()=>onScroll(ha, hb);
    const sb = ()=>onScroll(hb, ha);
    ha.addEventListener("scroll", sa);
    hb.addEventListener("scroll", sb);
    return ()=>{ ha.removeEventListener("scroll", sa); hb.removeEventListener("scroll", sb); };
  },[sync]);

  let renderedL = marked.parse(left);
  let renderedR = marked.parse(right);

  if (compare) {
    const diffs = diffLines(left, right);
    let l = "", r = "";
    diffs.forEach(d=>{
      const html = marked.parse(d.value);
      if (d.added) r += `<div class='diff-added'>${html}</div>`;
      else if (d.removed) l += `<div class='diff-removed'>${html}</div>`;
      else { l += `<div class='diff-changed'>${html}</div>`; r += `<div class='diff-changed'>${html}</div>`; }
    });
    renderedL = l; renderedR = r;
  }

  const words = (left+" "+right).trim().split(/\s+/).filter(Boolean).length;

  const exportHTML = ()=>{
    const blob = new Blob([`<div style="display:flex;gap:20px"><div>${renderedL}</div><div>${renderedR}</div></div>`],{type:"text/html"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "md-compare.html";
    a.click();
  };

  const upload = (side:"L"|"R")=>{
    const inp = document.createElement("input");
    inp.type="file"; inp.accept=".md,.txt";
    inp.onchange = async ()=>{
      const f = inp.files?.[0]; if (!f) return;
      const t = await f.text();
      side==="L"?setLeft(t):setRight(t);
    };
    inp.click();
  };

  const clear = ()=>{ setLeft(""); setRight(""); };

  return (
    <div>
     <div className="toolbar">
<div className="toolbar-group">
  <button className="btn" onClick={()=>upload("L")}>
    Upload Left
  </button>
  <button className="btn" onClick={()=>upload("R")}>
    Upload Right
  </button>
</div>

  <div className="toolbar-group">
    <button className="btn subtle" onClick={clear}>
      Clear
    </button>
  </div>

  <div className="toolbar-spacer" />

  <div className="segmented">
    <button
      className={mode==="raw" ? "active" : ""}
      onClick={()=>setMode("raw")}
    >
      Raw
    </button>
    <button
      className={mode==="rendered" ? "active" : ""}
      onClick={()=>setMode("rendered")}
    >
      Rendered
    </button>
  </div>
</div>
      <div className="container">
        <Panel title="Left" text={left} setText={setLeft} mode={mode}  syncRef={scrollRefs} />
        <Panel title="Right" text={right} setText={setRight} mode={mode} syncRef={scrollRefs} />
      </div>
      {/* <div className="status">
        <div>Status: Editing</div>
        <div>Words: {words}</div>
      </div> */}
    </div>
  );
}
