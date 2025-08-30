// src/components/PersonalDetails.jsx
import React from "react";
import "./table.css"; 

const PersonalDetails = () => {
  const details = {
    name: "dhruv mojila",
    age: 19,
    email: "dhruv@gmail.com",
    phone: "+91 9904880119",
    address: "surat",
  };

  return (
    <div className="table-container">
      <h2>Personal Details</h2>
      <table className="details-table">
        <tbody>
          {Object.entries(details).map(([key, value]) => (
            <tr key={key}>
              <td className="label">{key.toUpperCase()}</td>
              <td className="value">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PersonalDetails;
