import { useState } from "react";

function StudyLens(){
 const [fileName,setFileName]=useState(""); const [text,setText]=useState(""); const [summary,setSummary]=useState(""); const [error,setError]=useState("");
 async function handleFile(event){const file=event.target.files?.[0];if(!file)return;setError("");setSummary("");setFileName(file.name);
  if(file.size>2*1024*1024){setError("Please choose a text file smaller than 2 MB.");return}
  if(!/\.(txt|md|csv)$/i.test(file.name) && !["text/plain","text/markdown","text/csv"].includes(file.type)){setError("This first version supports TXT, Markdown, and CSV files. PDF and Word analysis will be added with document-processing support.");return}
  try{setText(await file.text())}catch{setError("This file could not be read in your browser.")}
 }
 function makeNotes(){const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);const words=text.trim().split(/\s+/).filter(Boolean);const headings=lines.filter(x=>/^#{1,6}\s|^[A-Z][A-Z\s0-9:-]{4,}$/.test(x)).slice(0,12);const bullets=lines.filter(x=>/^[-*•]\s/.test(x)).slice(0,12);setSummary([headings.length?"Key headings:\n"+headings.join("\n"):"",bullets.length?"Listed points:\n"+bullets.join("\n"):"",`Document contains approximately ${words.length} words across ${lines.length} non-empty lines. Review the extracted text below and add your own study notes.`].filter(Boolean).join("\n\n"))}
 return <div className="feature-page"><div className="subjects-header"><div><p className="welcome">TURN MATERIAL INTO MOMENTUM</p><h1 className="page-title">📄 StudyLens</h1><p className="page-description">Bring your learning material into one focused reading space and create a quick outline.</p></div></div>
 <div className="panel studylens-upload"><div className="upload-symbol">↥</div><h2>Import study material</h2><p>Choose a TXT, Markdown, or CSV file. Processing happens locally in this browser; files are not uploaded.</p><label className="primary-button upload-button">Choose a file<input type="file" accept=".txt,.md,.csv,text/plain,text/markdown,text/csv" onChange={handleFile} hidden/></label>{fileName&&<p className="muted-copy">Selected: {fileName}</p>}{error&&<p className="inline-error" role="alert">{error}</p>}</div>
 {text&&<><section className="panel lens-content"><div className="panel-heading"><h2>Extracted content</h2><span className="muted-copy">{text.length.toLocaleString()} characters</span></div><textarea value={text} onChange={e=>{setText(e.target.value);setSummary("")}} rows="12" aria-label="Extracted study material"/></section><div className="feature-actions"><button className="primary-button" onClick={makeNotes}>Create quick outline</button><button className="secondary-button" onClick={()=>{setText("");setSummary("");setFileName("")}}>Clear</button></div></>}
 {summary&&<section className="panel lens-summary"><h2>Study outline</h2><pre>{summary}</pre><button className="secondary-button" onClick={()=>navigator.clipboard?.writeText(summary)}>Copy outline</button></section>}
 <p className="data-note">StudyLens currently offers local text extraction and a lightweight outline. AI-powered PDF / DOCX analysis is not connected yet.</p>
 </div>
}
export default StudyLens;