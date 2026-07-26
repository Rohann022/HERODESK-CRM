import { useEffect, useState } from "react";
import API from "../api/axios";
import LeadTable from "../components/dashboard/LeadTable";

const Leads = () => {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads");
      setLeads(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  return (
    <>
      <h1 className="text-4xl font-bold mb-8">
        Lead Management
      </h1>

      <LeadTable
        leads={leads}
        refresh={fetchLeads}
      />
    </>
  );
};

export default Leads;