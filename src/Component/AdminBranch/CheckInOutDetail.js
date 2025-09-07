import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { dummyData } from "./data";
import styles from "./CheckInOutDetail.module.css";

// Helper to calculate hours between timeIn and timeOut
const calculateHours = (timeIn, timeOut) => {
  if (
    !timeIn ||
    !timeOut ||
    timeIn === "-" ||
    timeOut === "-" ||
    timeIn === "--" ||
    timeOut === "--"
  )
    return 0;

  const [inHour, inMin] = timeIn.split(":").map(Number);
  const [outHour, outMin] = timeOut.split(":").map(Number);

  const inTime = new Date(0, 0, 0, inHour, inMin);
  const outTime = new Date(0, 0, 0, outHour, outMin);

  let diff = (outTime - inTime) / (1000 * 60 * 60);
  if (diff < 0) diff += 24; // handle overnight work

  return diff;
};

const CheckInOutDetail = () => {
  const { id, date } = useParams();
  const navigate = useNavigate();

  const employeeId = parseInt(id);

  // All check-ins for this employee on that date
  const records = dummyData.filter(
    (r) => r.id === employeeId && r.date === date
  );

  // Calculate total hours worked (supports arrays and single values)
  const totalHours = records.reduce((sum, rec) => {
    if (Array.isArray(rec.timeIn) && Array.isArray(rec.timeOut)) {
      return (
        sum +
        rec.timeIn.reduce(
          (s, tIn, i) => s + calculateHours(tIn, rec.timeOut[i]),
          0
        )
      );
    }
    return sum + calculateHours(rec.timeIn, rec.timeOut);
  }, 0);

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Back
      </button>
      <h2>Check-In / Check-Out Details</h2>
      <div className={styles.infoBox}>
        <p>
          <strong>Employee ID:</strong> {employeeId}
        </p>
        <p>
          <strong>Date:</strong> {date}
        </p>
        <p>
          <strong>Total Hours Worked:</strong> {totalHours.toFixed(2)} hrs
        </p>
      </div>

      {records.length === 0 ? (
        <p>No records found for this date.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Time In</th>
              <th>Time Out</th>
              <th>Hours Worked</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, idx) => {
              // Case: Arrays
              if (Array.isArray(rec.timeIn) && Array.isArray(rec.timeOut)) {
                return rec.timeIn.map((tIn, i) => (
                  <tr key={`${idx}-${i}`}>
                    <td data-label="Time In">{tIn}</td>
                    <td data-label="Time Out">{rec.timeOut[i]}</td>
                    <td data-label="Hours Worked">
                      {calculateHours(tIn, rec.timeOut[i]).toFixed(2)} hrs
                    </td>
                  </tr>
                ));
              }

              // Case: Single values
              return (
                <tr key={idx}>
                  <td data-label="Time In">{rec.timeIn}</td>
                  <td data-label="Time Out">{rec.timeOut}</td>
                  <td data-label="Hours Worked">
                    {calculateHours(rec.timeIn, rec.timeOut).toFixed(2)} hrs
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CheckInOutDetail;
