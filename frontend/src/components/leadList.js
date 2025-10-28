




import React, { useEffect, useState } from "react";
import { getLeads, deleteLead, updateLead } from "../api/leadAPI";
import "../App.css";

const LeadList = ({ refresh }) => {
  const [leads, setLeads] = useState([]);
  const [editingLead, setEditingLead] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    status: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getLeads()
      .then((res) => {
        if (mounted) setLeads(res.data || []);
      })
      .catch((err) => console.error("getLeads error:", err))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [refresh]);

  const handleDelete = async (id) => {
    try {
      await deleteLead(id);
      setLeads((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      console.error("deleteLead error:", err);
    }
  };

  const handleEditClick = (lead) => {
    setEditingLead(lead._id);
    setEditForm({
      name: lead.name || "",
      email: lead.email || "",
      phone: lead.phone || "",
      source: lead.source || "",
      status: lead.status || "",
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (id) => {
    try {
      await updateLead(id, editForm);
      setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, ...editForm } : l)));
      setEditingLead(null);
    } catch (err) {
      console.error("updateLead error:", err);
    }
  };

  const handleCancel = () => {
    setEditingLead(null);
  };

  if (loading) return <div className="leadlist-loading">Loading leads...</div>;

  return (
    <div className="leadlist-container">
      <h4 className="leadlist-title">Lead List</h4>

      <div className="leadlist-table-wrap">
        <table className="leadlist-table">
          <thead>
            <tr>
              <th className="col-name">Name</th>
              <th className="col-email">Email</th>
              <th className="col-phone">Phone</th>
              <th className="col-source">Source</th>
              <th className="col-status">Status</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className={editingLead === lead._id ? "editing" : ""}>
                {editingLead === lead._id ? (
                  <>
                    <td>
                      <input
                        type="text"
                        name="name"
                        value={editForm.name}
                        onChange={handleEditChange}
                        className="form-input"
                        placeholder="Name"
                      />
                    </td>
                    <td>
                      <input
                        type="email"
                        name="email"
                        value={editForm.email}
                        onChange={handleEditChange}
                        className="form-input"
                        placeholder="Email"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        name="phone"
                        value={editForm.phone}
                        onChange={handleEditChange}
                        className="form-input"
                        placeholder="Phone"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        name="source"
                        value={editForm.source}
                        onChange={handleEditChange}
                        className="form-input"
                        placeholder="Source"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        name="status"
                        value={editForm.status}
                        onChange={handleEditChange}
                        className="form-input"
                        placeholder="Status"
                      />
                    </td>
                    <td className="actions-col">
                      <button
                        className="btn btn-sm btn-save"
                        onClick={() => handleUpdate(lead._id)}
                      >
                        Save
                      </button>
                      <button className="btn btn-sm btn-cancel" onClick={handleCancel}>
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.phone}</td>
                    <td>{lead.source}</td>
                    <td>{lead.status}</td>
                    <td className="actions-col">
                      <button className="btn btn-sm btn-edit" onClick={() => handleEditClick(lead)}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-delete" onClick={() => handleDelete(lead._id)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
            {leads.length === 0 && (
              <tr>
                <td colSpan="6" className="no-data">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      
      <div className="leadlist-cards">
        {leads.map((lead) => (
          <div key={lead._id} className="lead-card">
            <div className="lead-card-row">
              <div className="lead-card-label">Name</div>
              <div className="lead-card-value">{lead.name}</div>
            </div>
            <div className="lead-card-row">
              <div className="lead-card-label">Email</div>
              <div className="lead-card-value">{lead.email}</div>
            </div>
            <div className="lead-card-row">
              <div className="lead-card-label">Phone</div>
              <div className="lead-card-value">{lead.phone}</div>
            </div>
            <div className="lead-card-row">
              <div className="lead-card-label">Source</div>
              <div className="lead-card-value">{lead.source}</div>
            </div>
            <div className="lead-card-row">
              <div className="lead-card-label">Status</div>
              <div className="lead-card-value">{lead.status}</div>
            </div>
            <div className="lead-card-actions">
              <button className="btn btn-sm btn-edit" onClick={() => handleEditClick(lead)}><i class="bi bi-pencil-square"></i></button>
              <button className="btn btn-sm btn-delete" onClick={() => handleDelete(lead._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeadList;

