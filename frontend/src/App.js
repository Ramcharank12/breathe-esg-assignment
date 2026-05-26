import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [file,setFile]=useState(null);
  const [source,setSource]=useState("SAP");
  const [records,setRecords]=useState([]);
  const [auditLogs,setAuditLogs]=useState([]);

  useEffect(()=>{

    fetchRecords();
    fetchAudit();

  },[]);

  const fetchRecords=async()=>{

    const response=await axios.get(
      "http://127.0.0.1:8000/api/records/"
    );

    setRecords(response.data);

  };

  const fetchAudit=async()=>{

    const response=await axios.get(
      "http://127.0.0.1:8000/api/audit/"
    );

    setAuditLogs(response.data);

  };

  const uploadFile=async()=>{

    if(!file){

      alert("Select CSV file");

      return;
    }

    const formData=new FormData();

    formData.append("file",file);

    formData.append("source",source);

    await axios.post(

      "http://127.0.0.1:8000/api/upload/",

      formData

    );

    alert("Upload Successful");

    fetchRecords();

  };

  const updateStatus=async(id,action)=>{

    await axios.post(

      `http://127.0.0.1:8000/api/review/${id}/`,

      {action}

    );

    fetchRecords();

    fetchAudit();

  };

  const approved=
  records.filter(
    r=>r.review_status==="Approved"
  ).length;

  const rejected=
  records.filter(
    r=>r.review_status==="Rejected"
  ).length;

  const suspicious=
  records.filter(
    r=>r.review_status==="Suspicious"
  ).length;

  return(

<div
style={{
background:"#020617",
minHeight:"100vh",
padding:"35px",
fontFamily:"Arial",
color:"white"
}}
>

<h1
style={{
fontSize:"40px",
marginBottom:"8px"
}}
>

ESG Analyst Command Center

</h1>

<p
style={{
color:"#94a3b8"
}}
>

Enterprise ESG ingestion, normalization, analyst review and audit workflow.

</p>

<br/>

<div
style={{
display:"flex",
gap:"20px",
marginBottom:"30px"
}}
>

<Card
title="Total Records"
value={records.length}
/>

<Card
title="Approved"
value={approved}
/>

<Card
title="Rejected"
value={rejected}
/>

<Card
title="Suspicious"
value={suspicious}
/>

</div>

<div style={panel}>

<h2>
Upload ESG Source
</h2>

<select
value={source}
onChange={(e)=>
setSource(
e.target.value
)
}
style={input}
>

<option>SAP</option>
<option>UTILITY</option>
<option>TRAVEL</option>

</select>

<br/><br/>

<input
type="file"
onChange={(e)=>
setFile(
e.target.files[0]
)
}
/>

<br/><br/>

<button
style={uploadBtn}
onClick={uploadFile}
>

Upload CSV

</button>

</div>

<br/>

<div style={panel}>

<h2>
Review Queue
</h2>

<table
style={{
width:"100%",
borderCollapse:"collapse"
}}
>

<thead>

<tr>

<th style={th}>
Source
</th>

<th style={th}>
Activity
</th>

<th style={th}>
Quantity
</th>

<th style={th}>
Scope
</th>

<th style={th}>
Status
</th>

<th style={th}>
Action
</th>

</tr>

</thead>

<tbody>

{records.map((record)=>(

<tr key={record.id}>

<td style={td}>
{record.source}
</td>

<td style={td}>
{record.activity_type}
</td>

<td style={td}>
{record.quantity}
</td>

<td style={td}>
{record.scope}
</td>

<td style={td}>

<span
style={{

padding:"6px 10px",

borderRadius:"8px",

background:

record.review_status==="Approved"

? "#14532d"

: record.review_status==="Rejected"

? "#7f1d1d"

: record.review_status==="Suspicious"

? "#78350f"

: "#334155"

}}
>

{record.review_status}

</span>

</td>

<td style={td}>

<button
style={approveBtn}
onClick={()=>updateStatus(
record.id,
"Approved"
)}
>

Approve

</button>

<button
style={rejectBtn}
onClick={()=>updateStatus(
record.id,
"Rejected"
)}
>

Reject

</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

<br/>

<div style={panel}>

<h2>
Audit Timeline
</h2>

{auditLogs.map((log,index)=>(

<div
key={index}
style={{
padding:"14px",
marginBottom:"10px",
background:"#0f172a",
borderRadius:"10px"
}}
>

<b>

{log.action}

</b>

{" "}→{" "}

{log.record}

<br/>

<span
style={{
color:"#94a3b8",
fontSize:"13px"
}}
>

{log.timestamp}

</span>

</div>

))}

</div>

</div>

  );

}

function Card({title,value}){

return(

<div
style={{

background:"#1e293b",

padding:"22px",

borderRadius:"14px",

flex:1

}}
>

<h1>

{value}

</h1>

<p>

{title}

</p>

</div>

);

}

const panel={

background:"#1e293b",

padding:"25px",

borderRadius:"16px"

};

const input={

padding:"10px",

borderRadius:"8px"

};

const uploadBtn={

background:"#2563eb",

color:"white",

border:"none",

padding:"12px 24px",

borderRadius:"8px",

cursor:"pointer"

};

const approveBtn={

background:"#16a34a",

color:"white",

border:"none",

padding:"8px 14px",

marginRight:"10px",

borderRadius:"8px",

cursor:"pointer"

};

const rejectBtn={

background:"#dc2626",

color:"white",

border:"none",

padding:"8px 14px",

borderRadius:"8px",

cursor:"pointer"

};

const th={

padding:"14px",

textAlign:"left"

};

const td={

padding:"14px",

borderTop:"1px solid #334155"

};

export default App;