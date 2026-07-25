import {
FiUsers,
FiTrendingUp,
FiCheckCircle,
FiUserCheck
} from "react-icons/fi";

const DashboardCards=({stats})=>{

const cards=[

{
title:"Total Leads",
value:stats.total,
icon:<FiUsers/>
},

{
title:"New",
value:stats.newLeads,
icon:<FiTrendingUp/>
},

{
title:"Qualified",
value:stats.qualified,
icon:<FiUserCheck/>
},

{
title:"Closed",
value:stats.closed,
icon:<FiCheckCircle/>
}

];

return(

<div className="grid md:grid-cols-4 gap-5 mt-8">

{

cards.map(card=>(

<div
key={card.title}
className="bg-slate-900 p-6 rounded-xl">

<div className="text-3xl mb-4">
{card.icon}
</div>

<h2 className="text-4xl font-bold">

{card.value}

</h2>

<p className="text-slate-400 mt-2">

{card.title}

</p>

</div>

))

}

</div>

);

};

export default DashboardCards;