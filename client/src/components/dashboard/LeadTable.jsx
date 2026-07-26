import API from "../../api/axios";
import toast from "react-hot-toast";

const LeadTable = ({ leads, refresh }) => {

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/leads/${id}`, {
        status,
      });

      toast.success("Status Updated");
      refresh();

    } catch (err) {
      console.log(err);
      toast.error("Failed");
    }
  };

  const deleteLead = async (id) => {

    if (!window.confirm("Delete this lead?")) return;

    try {

      await API.delete(`/leads/${id}`);

      toast.success("Lead Deleted");

      refresh();

    } catch (err) {

      console.log(err);

      toast.error("Delete Failed");

    }

  };

  return (

    <div className="bg-slate-900 rounded-xl p-6 mt-8 overflow-auto">

      <table className="w-full">

        <thead>

          <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Status</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            leads.map((lead) => (

              <tr
                key={lead.id}
                className="border-b border-slate-800 h-16"
              >

                <td>{lead.name}</td>

                <td>{lead.email}</td>

                <td>{lead.company}</td>

                <td>

                  <select
                    value={lead.status}
                    onChange={(e) =>
                      updateStatus(lead.id, e.target.value)
                    }
                    className="bg-slate-800 rounded px-2 py-1"
                  >

                    <option value="NEW">NEW</option>

                    <option value="IN_PROGRESS">
                      IN PROGRESS
                    </option>

                    <option value="QUALIFIED">
                      QUALIFIED
                    </option>

                    <option value="CLOSED">
                      CLOSED
                    </option>

                  </select>

                </td>

                <td>

                  <button
                    onClick={() => deleteLead(lead.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          }

        </tbody>

      </table>

    </div>

  );

};

export default LeadTable;