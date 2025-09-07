/*
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";
import { agencies } from "./datas";

const Dashboard = () => {
  const [selectedType, setSelectedType] = useState("");
  const navigate = useNavigate();

  const allTypes = [...new Set(agencies.flatMap((a) => a.types))];
  const totalEmployees = agencies.reduce((acc, agency) => acc + agency.employees.length, 0);
  const totalAgencies = agencies.length;

  const todayStatus = agencies.reduce(
    (acc, agency) => {
      agency.employees.forEach((emp) => {
        emp.present ? acc.present++ : acc.absent++;
      });
      return acc;
    },
    { present: 0, absent: 0 }
  );

  const filteredAgencies = selectedType
    ? agencies.filter((agency) => agency.types.includes(selectedType))
    : agencies;

  const alertAgencies = filteredAgencies.filter((agency) =>
    agency.employees.some((emp) => !emp.present)
  );

  return (
    <div className={styles.dashboard}>
      
      <div className={styles.headerRow}>
        <h2>Dashboard</h2>
        <div className={styles.headerButtons}>
          <button onClick={() => navigate("/admin-login/card/add-agency")}>Add Agency</button>
          <button onClick={() => navigate("/admin-login/card/claim-requests")}>View Requests</button>
          <button onClick={() => navigate("/delete-agency")}>Delete Agency</button>
        </div>
      </div>

     
      <div className={styles.topCards}>
        <div className={styles.topCard}>
          <span>Total Employees</span>
          <strong>{totalEmployees}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Total Agencies</span>
          <strong>{totalAgencies}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Present</span>
          <strong>{todayStatus.present}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Absent</span>
          <strong>{todayStatus.absent}</strong>
        </div>
      </div>

    
      <h3> Agencies</h3>
      <div className={styles.filterSection}>
        <label>Select Service Type:</label>
        <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
          <option value="">All</option>
          {allTypes.map((type, idx) => (
            <option key={idx} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

     
      <div className={styles.bottomSection}>
        
        <div className={styles.leftColumn}>
          {filteredAgencies.map((agency) => {
            const present = agency.employees.filter((e) => e.present).length;
            const absent = agency.employees.length - present;

            return (
              <div
                key={agency.id}
                className={styles.agencyCard}
                onClick={() => navigate(`/agency/${agency.id}`)}
              >
                <strong>{agency.name}</strong>
                <span>Types: {agency.types.join(", ")}</span>
                <small>Present: {present} | Absent: {absent}</small>
              </div>
            );
          })}
        </div>

        
        <div className={styles.alertBox}>
          <strong>Alerts</strong>
          <ul>
            {alertAgencies.length > 0 ? (
              alertAgencies.map((agency) => (
                <li key={agency.id}>{agency.name} has absentees today</li>
              ))
            ) : (
              <li>No absentees today</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
*/
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";
import { agencies as initialAgencies } from "./datas";
import { FaTrashAlt } from "react-icons/fa";

const Dashboard = () => {
  const [selectedType, setSelectedType] = useState("");
  const [agencies, setAgencies] = useState(initialAgencies);
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [agenciesToDelete, setAgenciesToDelete] = useState([]);
  const navigate = useNavigate();

  const allTypes = [...new Set(agencies.flatMap((a) => a.types))];
  const totalEmployees = agencies.reduce((acc, agency) => acc + agency.employees.length, 0);
  const totalAgencies = agencies.length;

  const todayStatus = agencies.reduce(
    (acc, agency) => {
      agency.employees.forEach((emp) => {
        emp.present ? acc.present++ : acc.absent++;
      });
      return acc;
    },
    { present: 0, absent: 0 }
  );

  const filteredAgencies = selectedType
    ? agencies.filter((agency) => agency.types.includes(selectedType))
    : agencies;

  const alertAgencies = filteredAgencies.filter((agency) =>
    agency.employees.some((emp) => !emp.present)
  );

  const handleAgencyClick = (agencyId) => {
    if (isDeleteMode) {
      setAgenciesToDelete((prev) =>
        prev.includes(agencyId) ? prev.filter((id) => id !== agencyId) : [...prev, agencyId]
      );
    } else {
      navigate(`/agency/${agencyId}`);
    }
  };

  const toggleDeleteMode = () => {
    setIsDeleteMode(!isDeleteMode);
    if (isDeleteMode) {
      setAgenciesToDelete([]); // clear selection when exiting delete mode
    }
  };

  const handleActualDeletion = () => {
    const updatedAgencies = agencies.filter((agency) => !agenciesToDelete.includes(agency.id));
    setAgencies(updatedAgencies);
    setAgenciesToDelete([]);
    setIsDeleteMode(false);
  };

  return (
    <div className={styles.dashboard}>
      {/* Header with Buttons */}
      <div className={styles.headerRow}>
        <h2>Dashboard</h2>
        <div className={styles.headerButtons}>
          <button onClick={() => navigate("/admin-login/card/add-agency")}>Add Agency</button>
          <button onClick={() => navigate("/admin-login/card/claim-requests")}>View Requests</button>
          <button onClick={toggleDeleteMode}>
            {isDeleteMode ? "Cancel Delete" : "Delete Agency"}
          </button>
        </div>
      </div>

      {/* Top Summary Cards */}
      <div className={styles.topCards}>
        <div className={styles.topCard}>
          <span>Total Employees</span>
          <strong>{totalEmployees}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Total Agencies</span>
          <strong>{totalAgencies}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Present</span>
          <strong>{todayStatus.present}</strong>
        </div>
        <div className={styles.topCard}>
          <span>Absent</span>
          <strong>{todayStatus.absent}</strong>
        </div>
      </div>

      {/* Filter */}
      <h3>Agencies</h3>
      <div className={styles.filterSection}>
        <label>Select Service Type:</label>
        <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
          <option value="">All</option>
          {allTypes.map((type, idx) => (
            <option key={idx} value={type}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Main Content */}
      <div className={styles.bottomSection}>
        {/* Left Column: Agencies */}
        <div className={styles.leftColumn}>
          {filteredAgencies.map((agency) => {
            const present = agency.employees.filter((e) => e.present).length;
            const absent = agency.employees.length - present;

            return (
              <div
                key={agency.id}
                className={`${styles.agencyCard} ${
                  isDeleteMode && agenciesToDelete.includes(agency.id) ? styles.cardSelected : ""
                }`}
                onClick={() => handleAgencyClick(agency.id)}
              >
                <strong>{agency.name}</strong>
                <span>Types: {agency.types.join(", ")}</span>
                <small>
                  Present: {present} | Absent: {absent}
                </small>
              </div>
            );
          })}

          {isDeleteMode && (
            <button
              className={styles.confirmDeleteButton}
              onClick={handleActualDeletion}
              disabled={agenciesToDelete.length === 0}
            >
              Confirm Deletion ({agenciesToDelete.length})
            </button>
          )}
        </div>

        {/* Right Column: Alerts */}
        <div className={styles.alertBox}>
          <strong>Alerts</strong>
          <ul>
            {alertAgencies.length > 0 ? (
              alertAgencies.map((agency) => (
                <li key={agency.id}>{agency.name} has absentees today</li>
              ))
            ) : (
              <li>No absentees today</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
