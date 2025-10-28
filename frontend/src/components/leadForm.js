


import React, { useState } from "react";
import { createLead } from "../api/leadAPI";
import "../App.css";

const LeadForm = ({ onAdded }) => {
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    status: "New",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  
  const handleChange = (e) => {
    setLead({ ...lead, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); 
  };

  const validate = () => {
    let newErrors = {};

    if (!lead.name.trim()) newErrors.name = "Name is required.";

    if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))
      newErrors.email = "Enter a valid email.";

    if (!lead.phone.trim()) newErrors.phone = "Phone number is required.";
    else if (!/^[0-9]{10}$/.test(lead.phone))
      newErrors.phone = "Phone must be 10 digits.";

    if (!lead.source.trim()) newErrors.source = "Source is required.";

    return newErrors;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setLoading(true);
    try {
      await createLead(lead);
      setLead({
        name: "",
        email: "",
        phone: "",
        source: "",
        status: "New",
      });
      setErrors({});
      onAdded();
    } catch (error) {
      console.error("Error creating lead:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="leadform-container">
      <h4 className="leadform-title">Add Lead</h4>

      <div className="leadform-group">
        <label htmlFor="name">Name</label>
        <input
          className={`leadform-input ${errors.name ? "invalid" : ""}`}
          id="name"
          name="name"
          placeholder="Enter name"
          value={lead.name}
          onChange={handleChange}
        />
        {errors.name && <small className="error-text">{errors.name}</small>}
      </div>

   
      <div className="leadform-group">
        <label htmlFor="email">Email</label>
        <input
          className={`leadform-input ${errors.email ? "invalid" : ""}`}
          id="email"
          type="email"
          name="email"
          placeholder="Enter email"
          value={lead.email}
          onChange={handleChange}
        />
        {errors.email && <small className="error-text">{errors.email}</small>}
      </div>

    
      <div className="leadform-group">
        <label htmlFor="phone">Phone</label>
        <input
          className={`leadform-input ${errors.phone ? "invalid" : ""}`}
          id="phone"
          name="phone"
          placeholder="Enter 10-digit phone"
          value={lead.phone}
          onChange={handleChange}
        />
        {errors.phone && <small className="error-text">{errors.phone}</small>}
      </div>

      <div className="leadform-group">
        <label htmlFor="source">Source</label>
        <input
          className={`leadform-input ${errors.source ? "invalid" : ""}`}
          id="source"
          name="source"
          placeholder="e.g. Website, Referral"
          value={lead.source}
          onChange={handleChange}
        />
        {errors.source && <small className="error-text">{errors.source}</small>}
      </div>

      <div className="leadform-group">
        <label htmlFor="status">Status</label>
        <select
          className="leadform-input"
          id="status"
          name="status"
          value={lead.status}
          onChange={handleChange}
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Lost</option>
          <option>Converted</option>
        </select>
      </div>

     
      <button type="submit" className="leadform-btn" disabled={loading}>
        {loading ? "Adding..." : "Add Lead"}
      </button>
    </form>
  );
};

export default LeadForm;
