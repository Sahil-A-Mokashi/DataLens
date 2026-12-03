import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./src/styles/base.css"; import "./src/styles/auth.css"; import "./src/styles/workspace.css"; import "./src/styles/brand.css"; import "./src/styles/cleaning.css"; import "./src/styles/schema.css"; import "./src/styles/health.css"; import "./src/styles/assessment-layout.css"; import "./src/styles/polish.css"; import "./src/styles/layout-fixes.css"; import "./src/styles/issue-tables.css"; import "./src/styles/dark-theme.css";
import InvalidExplorer from "./src/components/cleaning/InvalidExplorer";
const cols = ["id","name","age","signup_date","phone","country","salary","email"];
const records = Array.from({length:60},(_,i)=>({id:i+1,name:"Name "+i,age:i%3?"abc":30,signup_date:"2024-01-01",phone:"12345678",country:"India",salary:5000,email:"x@y.com"}));
const mism = records.map((r,i)=>({row:i+2,value:r.age,detectedType:"text",expectedType:"numeric"})).filter((_,i)=>i%3);
function App(){
 const [s,setS]=useState({age:{method:"keep",expectedType:"numeric"}});
 const [ex,setEx]=useState({}); const [all,setAll]=useState({invalid:false}); const [open,setOpen]=useState(true);
 const pg=(rows)=>({rows:rows.slice(0,10),page:1,totalPages:Math.ceil(rows.length/10),totalRows:rows.length,startRow:1,endRow:10});
 return <InvalidExplorer cleaningPreview={{schemaColumns:[{column:"age",mismatches:mism,mismatchCount:mism.length},{column:"phone",mismatches:[],mismatchCount:0}]}} datasetColumns={cols} getPaginatedRows={pg} getRecordForRow={(n)=>records[n-2]} invalidExcludedRows={ex} invalidSectionOpen={open} invalidStrategies={s} issueViewAllRows={all} renderPagination={()=>null} selectedDataset={{records}} selectedIssueColumn={{invalid:"age"}} setInvalidExcludedRows={setEx} setInvalidSectionOpen={setOpen} setInvalidStrategies={setS} setIssueColumn={()=>{}} setIssueViewAllRows={setAll}/>;
}
createRoot(document.querySelector("main")).render(<App/>);
