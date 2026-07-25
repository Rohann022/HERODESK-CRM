const LeadTable=({leads})=>{

return(

<div className="bg-slate-900 rounded-xl p-6 mt-8 overflow-auto">

<table className="w-full">

<thead>

<tr>

<th>Name</th>

<th>Email</th>

<th>Company</th>

<th>Status</th>

</tr>

</thead>

<tbody>

{

leads.map(lead=>(

<tr
key={lead.id}
className="border-b border-slate-800 h-14">

<td>{lead.name}</td>

<td>{lead.email}</td>

<td>{lead.company}</td>

<td>{lead.status}</td>

</tr>

))

}

</tbody>

</table>

</div>

);

};

export default LeadTable;