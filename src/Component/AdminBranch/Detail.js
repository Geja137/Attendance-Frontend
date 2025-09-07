/*import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { dummyData } from "./data";
import styles from "./Detail.module.css";

// ✅ calculate total hours for multiple in/out
const calculateWorkHours = (timeIns, timeOuts) => {
  if (!Array.isArray(timeIns) || !Array.isArray(timeOuts)) return 0;
  let total = 0;

  for (let i = 0; i < timeIns.length; i++) {
    const timeIn = timeIns[i];
    const timeOut = timeOuts[i];

    if (!timeIn || !timeOut || timeIn === "--" || timeOut === "--") continue;

    const [inHour, inMin] = timeIn.split(":").map(Number);
    const [outHour, outMin] = timeOut.split(":").map(Number);

    const inDate = new Date(0, 0, 0, inHour, inMin);
    const outDate = new Date(0, 0, 0, outHour, outMin);

    let diff = (outDate - inDate) / (1000 * 60 * 60);
    if (diff < 0) diff += 24;

    total += diff;
  }

  return total;
};

// ✅ compute FN & AN session status (with arrays)
const getSessionStatus = (status, timeIns, timeOuts) => {
  if (status === "Absent") {
    return { fn: "Absent", an: "Absent" };
  }

  if (!timeIns || !timeOuts || timeIns.length === 0 || timeOuts.length === 0) {
    return { fn: "--", an: "--" };
  }

  const totalHours = calculateWorkHours(timeIns, timeOuts);
  if (status === "Present" && totalHours > 5) {
    return { fn: "Present", an: "Present" };
  }

  const toMinutes = (t) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  const fnStart = 9 * 60;
  const fnEnd = 13 * 60;
  const anStart = 13 * 60;
  const anEnd = 17 * 60;

  let fnMinutes = 0;
  let anMinutes = 0;

  for (let i = 0; i < timeIns.length; i++) {
    const inMin = toMinutes(timeIns[i]);
    const outMin = toMinutes(timeOuts[i]);

    const overlap = (start1, end1, start2, end2) =>
      Math.max(0, Math.min(end1, end2) - Math.max(start1, start2));

    fnMinutes += overlap(inMin, outMin, fnStart, fnEnd);
    anMinutes += overlap(inMin, outMin, anStart, anEnd);
  }

  let fnStatus = fnMinutes > 0 ? "Present" : "Absent";
  let anStatus = anMinutes > 0 ? "Present" : "Absent";

  return { fn: fnStatus, an: anStatus };
};

const Detail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [records, setRecords] = useState(dummyData);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const employee =
    location.state?.employee || records.find((emp) => emp.id === parseInt(id));

  if (!employee) {
    return (
      <div className={styles.error}>
        <p>No employee data found. Please go back and try again.</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  let allAttendanceRecords = records
    .filter((item) => item.id === employee.id && item.date)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (selectedMonth || selectedYear) {
    allAttendanceRecords = allAttendanceRecords.filter((rec) => {
      const [year, month] = rec.date.split("-").map(Number);
      const matchesMonth = selectedMonth
        ? month === parseInt(selectedMonth)
        : true;
      const matchesYear = selectedYear ? year === parseInt(selectedYear) : true;
      return matchesMonth && matchesYear;
    });
  }

  const recordsPerPage = 10;
  const totalPages = Math.ceil(allAttendanceRecords.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = allAttendanceRecords.slice(
    indexOfFirstRecord,
    indexOfLastRecord
  );

  const handleDateChange = (e) => setSelectedDate(e.target.value);

  const handleDateOk = () => {
    if (!selectedDate) return alert("Please choose a date first.");
    const record = allAttendanceRecords.find((r) => r.date === selectedDate);
    if (record) {
      setSelectedRecord({ ...record });
      setShowModal(true);
    } else {
      alert("No record found for this date!");
    }
  };

  const toggleStatus = () => {
    setSelectedRecord((prev) => {
      if (prev.status === "Absent") {
        return { ...prev, status: "Present", timeIn: ["--"], timeOut: ["--"] };
      } else {
        return { ...prev, status: "Absent", timeIn: ["--"], timeOut: ["--"] };
      }
    });
  };

  const handleDone = () => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === employee.id && rec.date === selectedRecord.date
          ? { ...selectedRecord }
          : rec
      )
    );
    setShowModal(false);
    setSelectedDate("");
  };

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  const handleClearFilters = () => {
    setSelectedDate("");
    setSelectedMonth("");
    setSelectedYear("");
    setCurrentPage(1);
  };

  return (
    <div className={styles.detailContainer}>
      <div className={styles.leftPanel}>
        <h2>Employee Details</h2>
        <p><strong>ID:</strong> {employee.id}</p>
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Agency:</strong> {employee.agency || employee.role}</p>
        <p><strong>Position:</strong> {employee.position}</p>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.filterBox}>
          <label>Filter by Date: </label>
          <input type="date" value={selectedDate} onChange={handleDateChange} />
          <button onClick={handleDateOk}>OK</button>
        </div>

        <div className={styles.filterBox}>
          <label>Filter by Month & Year: </label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="">All Months</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(0, i).toLocaleString("default", { month: "long" })}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="">All Years</option>
            {[...new Set(records.map((r) => r.date.split("-")[0]))].map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <button onClick={handleClearFilters}>Clear</button>
        </div>

        <h3>Attendance Records</h3>
        <table className={styles.attendanceTable}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
              <th>First In</th>
              <th>Last Out</th>
              <th>Work Hours</th>
              <th>FN Session</th>
              <th>AN Session</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No attendance records found.
                </td>
              </tr>
            )}
            {currentRecords.map((record, idx) => {
              const hours = calculateWorkHours(record.timeIn, record.timeOut);
              const session = getSessionStatus(
                record.status,
                record.timeIn,
                record.timeOut
              );

              const firstIn = record.timeIn?.length ? record.timeIn[0] : "--";
              const lastOut = record.timeOut?.length
                ? record.timeOut[record.timeOut.length - 1]
                : "--";

              return (
                <tr
                  key={idx}
                  className={record.status === "Absent" ? styles.absentRow : ""}
                >
                  <td
                    className={styles.dateCell}
                    onClick={() =>
                      navigate(
                        `/admin-login/card/display/employee/${employee.id}/date/${record.date}`
                      )
                    }
                    style={{
                      cursor: "pointer",
                      color: "blue",
                      textDecoration: "underline",
                    }}
                  >
                    {record.date}
                  </td>
                  <td>{record.status}</td>
                  <td>{firstIn}</td>
                  <td>{lastOut}</td>
                  <td>{hours.toFixed(2)}</td>
                  <td>{session.fn}</td>
                  <td>{session.an}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className={styles.pagination}>
            {currentPage > 1 && (
              <button onClick={() => handlePageChange(currentPage - 1)}>
                Prev
              </button>
            )}
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                className={currentPage === i + 1 ? styles.activePage : ""}
              >
                {i + 1}
              </button>
            ))}
            {currentPage < totalPages && (
              <button onClick={() => handlePageChange(currentPage + 1)}>
                Next
              </button>
            )}
          </div>
        )}
      </div>

      
      {showModal && selectedRecord && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3>Attendance Details</h3>
            <p><strong>Date:</strong> {selectedRecord.date}</p>
            <p><strong>Status:</strong> {selectedRecord.status}</p>
            <p>
              <strong>First In:</strong>{" "}
              {selectedRecord.timeIn[0] || "--"}
            </p>
            <p>
              <strong>Last Out:</strong>{" "}
              {selectedRecord.timeOut[selectedRecord.timeOut.length - 1] || "--"}
            </p>
            <p>
              <strong>Work Hours:</strong>{" "}
              {calculateWorkHours(
                selectedRecord.timeIn,
                selectedRecord.timeOut
              ).toFixed(2)}
            </p>
            <button onClick={toggleStatus} className={styles.toggleBtn}>
              Toggle to {selectedRecord.status === "Present" ? "Absent" : "Present"}
            </button>
            <div className={styles.modalActions}>
              <button onClick={handleDone} className={styles.doneBtn}>
                Done
              </button>
              <button
                onClick={() => setShowModal(false)}
                className={styles.cancelBtn}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
*/
import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { dummyData } from "./data";
import styles from "./Detail.module.css";

// Convert "HH:MM" → minutes
const toMinutes = (t) => {
  if (!t || t === "--") return null;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

// Calculate total work hours from multiple check-ins/check-outs
const calculateWorkHours = (timeIns, timeOuts) => {
  if (!timeIns || !timeOuts) return 0;

  const ins = Array.isArray(timeIns) ? timeIns : [timeIns];
  const outs = Array.isArray(timeOuts) ? timeOuts : [timeOuts];

  let total = 0;
  for (let i = 0; i < ins.length; i++) {
    const inTime = ins[i];
    const outTime = outs[i];
    if (!inTime || !outTime || inTime === "--" || outTime === "--") continue;

    const [inHour, inMin] = inTime.split(":").map(Number);
    const [outHour, outMin] = outTime.split(":").map(Number);

    const inDate = new Date(0, 0, 0, inHour, inMin);
    const outDate = new Date(0, 0, 0, outHour, outMin);

    let diff = (outDate - inDate) / (1000 * 60 * 60);
    if (diff < 0) diff += 24; // handle overnight
    total += diff;
  }
  return total;
};

// Compute FN & AN session status based on midpoint of workingHours
const getSessionStatus = (status, timeIns, timeOuts, workingHours) => {
  if (status === "Absent") return { fn: "Absent", an: "Absent" };
  if (!timeIns || !timeOuts || !workingHours || workingHours.length === 0)
    return { fn: "--", an: "--" };

  const ins = Array.isArray(timeIns) ? timeIns : [timeIns];
  const outs = Array.isArray(timeOuts) ? timeOuts : [timeOuts];

  const session = workingHours[0]; // single session
  const start = toMinutes(session.checkIn);
  const end = toMinutes(session.checkOut);
  if (start === null || end === null) return { fn: "--", an: "--" };

  const mid = Math.floor((start + end) / 2); // midpoint

  let fnWorked = 0;
  let anWorked = 0;

  for (let i = 0; i < ins.length; i++) {
    const inMin = toMinutes(ins[i]);
    const outMin = toMinutes(outs[i]);
    if (inMin === null || outMin === null) continue;

    // overlap helper
    const overlap = (s1, e1, s2, e2) => Math.max(0, Math.min(e1, e2) - Math.max(s1, s2));

    fnWorked += overlap(inMin, outMin, start, mid);
    anWorked += overlap(inMin, outMin, mid, end);
  }

  const fnStatus = fnWorked >= (mid - start) * 0.9 ? "Present" : "Absent"; // at least 90% of session
  const anStatus = anWorked >= (end - mid) * 0.9 ? "Present" : "Absent";

  return { fn: fnStatus, an: anStatus };
};

const Detail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [records, setRecords] = useState(dummyData);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const employee =
    location.state?.employee || records.find((emp) => emp.id === parseInt(id));

  if (!employee) {
    return (
      <div className={styles.error}>
        <p>No employee data found. Please go back and try again.</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  let allAttendanceRecords = records
    .filter((item) => item.id === employee.id && item.date)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (selectedMonth || selectedYear) {
    allAttendanceRecords = allAttendanceRecords.filter((rec) => {
      const [year, month] = rec.date.split("-").map(Number);
      const matchesMonth = selectedMonth
        ? month === parseInt(selectedMonth)
        : true;
      const matchesYear = selectedYear ? year === parseInt(selectedYear) : true;
      return matchesMonth && matchesYear;
    });
  }

  const recordsPerPage = 10;
  const totalPages = Math.ceil(allAttendanceRecords.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = allAttendanceRecords.slice(
    indexOfFirstRecord,
    indexOfLastRecord
  );

  const handleDateChange = (e) => setSelectedDate(e.target.value);

  const handleDateOk = () => {
    if (!selectedDate) return alert("Please choose a date first.");
    const record = allAttendanceRecords.find((r) => r.date === selectedDate);
    if (record) {
      setSelectedRecord({ ...record });
      setShowModal(true);
    } else {
      alert("No record found for this date!");
    }
  };

  const toggleStatus = () => {
    setSelectedRecord((prev) => {
      if (prev.status === "Absent") {
        return { ...prev, status: "Present", timeIn: ["--"], timeOut: ["--"] };
      } else {
        return { ...prev, status: "Absent", timeIn: ["--"], timeOut: ["--"] };
      }
    });
  };

  const handleDone = () => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === employee.id && rec.date === selectedRecord.date
          ? { ...selectedRecord }
          : rec
      )
    );
    setShowModal(false);
    setSelectedDate("");
  };

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  const handleClearFilters = () => {
    setSelectedDate("");
    setSelectedMonth("");
    setSelectedYear("");
    setCurrentPage(1);
  };

  return (
    <div className={styles.detailContainer}>
      <div className={styles.leftPanel}>
        <h2>Employee Details</h2>
        <p><strong>ID:</strong> {employee.id}</p>
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Agency:</strong> {employee.agency || employee.role}</p>
        <p><strong>Position:</strong> {employee.position}</p>
      </div>

      <div className={styles.rightPanel}>
        {/* Filters */}
        <div className={styles.filterBox}>
          <label>Filter by Date: </label>
          <input type="date" value={selectedDate} onChange={handleDateChange} />
          <button onClick={handleDateOk}>OK</button>
        </div>

        <div className={styles.filterBox}>
          <label>Filter by Month & Year: </label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="">All Months</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {new Date(0, i).toLocaleString("default", { month: "long" })}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="">All Years</option>
            {[...new Set(records.map((r) => r.date.split("-")[0]))].map(
              (yr) => (
                <option key={yr} value={yr}>{yr}</option>
              )
            )}
          </select>

          <button onClick={handleClearFilters}>Clear</button>
        </div>

        {/* Attendance Table */}
        <h3>Attendance Records</h3>
        <table className={styles.attendanceTable}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
              <th>First Check-In</th>
              <th>Last Check-Out</th>
              <th>Work Hours</th>
              <th>FN Session</th>
              <th>AN Session</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No attendance records found.
                </td>
              </tr>
            )}
            {currentRecords.map((record, idx) => {
              const hours = calculateWorkHours(record.timeIn, record.timeOut);
              const session = getSessionStatus(
                record.status,
                record.timeIn,
                record.timeOut,
                record.workingHours
              );

              const firstIn = Array.isArray(record.timeIn)
                ? record.timeIn[0]
                : record.timeIn;
              const lastOut = Array.isArray(record.timeOut)
                ? record.timeOut[record.timeOut.length - 1]
                : record.timeOut;

              return (
                <tr
                  key={idx}
                  className={record.status === "Absent" ? styles.absentRow : ""}
                >
                  <td
                    className={styles.dateCell}
                    onClick={() =>
                      navigate(
                        `/admin-login/card/display/employee/${employee.id}/date/${record.date}`
                      )
                    }
                    style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}
                  >
                    {record.date}
                  </td>
                  <td>{record.status}</td>
                  <td>{firstIn}</td>
                  <td>{lastOut}</td>
                  <td>{hours.toFixed(2)}</td>
                  <td>{session.fn}</td>
                  <td>{session.an}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            {currentPage > 1 && (
              <button onClick={() => handlePageChange(currentPage - 1)}>Prev</button>
            )}
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                className={currentPage === i + 1 ? styles.activePage : ""}
              >
                {i + 1}
              </button>
            ))}
            {currentPage < totalPages && (
              <button onClick={() => handlePageChange(currentPage + 1)}>Next</button>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedRecord && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3>Attendance Details</h3>
            <p><strong>Date:</strong> {selectedRecord.date}</p>
            <p><strong>Status:</strong> {selectedRecord.status}</p>
            <p>
              <strong>First Check-In:</strong>{" "}
              {Array.isArray(selectedRecord.timeIn) ? selectedRecord.timeIn[0] : selectedRecord.timeIn}
            </p>
            <p>
              <strong>Last Check-Out:</strong>{" "}
              {Array.isArray(selectedRecord.timeOut)
                ? selectedRecord.timeOut[selectedRecord.timeOut.length - 1]
                : selectedRecord.timeOut}
            </p>
            <p>
              <strong>Work Hours:</strong>{" "}
              {calculateWorkHours(selectedRecord.timeIn, selectedRecord.timeOut).toFixed(2)}
            </p>
            <button onClick={toggleStatus} className={styles.toggleBtn}>
              Toggle to {selectedRecord.status === "Present" ? "Absent" : "Present"}
            </button>
            <div className={styles.modalActions}>
              <button onClick={handleDone} className={styles.doneBtn}>Done</button>
              <button onClick={() => setShowModal(false)} className={styles.cancelBtn}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
