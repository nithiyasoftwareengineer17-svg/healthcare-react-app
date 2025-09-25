// utils/readExcel.js
import * as XLSX from "xlsx";

export const readExcelFile = async () => {
  const response = await fetch('/data.xlsx');
  const arrayBuffer = await response.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const sheetName = workbook.SheetNames[0]; // first sheet
  const worksheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json(worksheet);
  //console.log(jsonData)
  return jsonData;
  
};