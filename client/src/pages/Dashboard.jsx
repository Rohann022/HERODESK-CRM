import { useEffect, useState } from "react";
import API from "../api/axios";

import DashboardCards from "../components/dashboard/DashboardCards";
import StatsChart from "../components/dashboard/StatsChart";

const Dashboard = () => {

  const [leads, setLeads] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    newLeads: 0,
    qualified: 0,
    closed: 0,
  });

  useEffect(() => {

    fetchStats();

    fetchLeads();

  }, []);

  const fetchLeads = async () => {

    try {

      const res = await API.get("/leads");

      setLeads(res.data.data);

    } catch (err) {

      console.log(err);

    }

  };

  const fetchStats = async () => {

    try {

      const res = await API.get("/leads/stats");

      setStats(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <>

      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <DashboardCards stats={stats} />

      <StatsChart leads={leads} />

    </>

  );

};

export default Dashboard;