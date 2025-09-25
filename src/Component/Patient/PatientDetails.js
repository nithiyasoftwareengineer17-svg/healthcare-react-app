import React, { useEffect, useState } from "react";
import { readExcelFile } from "../Dashboard/ExcelToJson";

function PatientDetails() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // ✅ Always keep hooks at the top
  useEffect(() => {
    const loadData = async () => {
      const Xlsxdata = await readExcelFile("/data.xlsx");
      setData(Xlsxdata);
    };
    loadData();
  }, []);

  // Reset to first page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // If still loading
  if (data.length === 0) {
    return (
      <h2
        style={{
          paddingTop: "100px",
          fontWeight: 700,
          color: "#0D6EFD",
        }}
      >
        Loading Excel data...
      </h2>
    );
  }

  const headers = Object.keys(data[0]);

  // 🔍 Filter rows by search (Claim ID only)
const filteredData = data.filter((row) =>
  ["Claim ID", "Insurance Company", "Patient"].some((key) =>
    row[key]?.toString().toLowerCase().includes(search.toLowerCase())
  )
);

  // 📄 Pagination logic
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  return (
    <div style={{ paddingTop: "65px" }}>
      <div className="container mt-5">
        <div className="content mb-3" style={{ color: "#0D6EFD" }}>
          <h2 style={{ fontWeight: 700 }}>Patient Data</h2>
        </div>

        {/* 🔍 Search Input */}
        {/* <div className="d-flex justify-content-end mb-3">
          <div className="input-group" style={{ maxWidth: "410px" }}>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-control custom-input"
              placeholder="Search Claim ID/Insurance Company/Patient"
              aria-label="Search"
            />
            <span className="input-group-text custom-input">
              <i className="bi bi-search" style={{color:"blue"}}></i>
            </span>
          </div>
        </div> */}
        <div className="d-flex justify-content-end mb-3">
            <div className="input-group" style={{ maxWidth: "410px" }}>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)} // ✅ keeps typing state
                className="form-control custom-input"
                style={{ fontSize: "18px", padding: "12px" }} // 🔹 bigger input text
                placeholder="Claim ID / Insurance Company / Patient"
                aria-label="Search"
              />
              <button
                className="input-group-text custom-input"
                onClick={() => setCurrentPage(1)} // ✅ resets to page 1 when searching
                style={{
                  cursor: "pointer",
                  fontSize: "20px", // 🔹 bigger icon
                  padding: "10px 16px",
                  backgroundColor: "white",
                  borderLeft: "none",
                }}
              >
                <i className="bi bi-search"></i>
                {/* <i className="bi bi-search" style={{ color: "blue" }}></i> */}
              </button>
            </div>
          </div>


        {/* 📊 Table */}
        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  style={{
                    fontWeight: 900,
                    fontSize: "16px",
                    padding: "20px",
                    textAlign: "center",
                  }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((row, index) => (
                <tr key={index}>
                  {headers.map((header) => (
                    <td key={header} className="px-5 py-2">
                      {row[header]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={headers.length} className="text-center py-3">
                  No matching records found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* 📌 Pagination Controls */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4 mb-5">
            <nav>
              <ul className="pagination">
                <li
                  className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                  >
                    Previous
                  </button>
                </li>

                {Array.from({ length: totalPages }, (_, i) => (
                  <li
                    key={i + 1}
                    className={`page-item ${
                      currentPage === i + 1 ? "active" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${
                    currentPage === totalPages ? "disabled" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientDetails;
