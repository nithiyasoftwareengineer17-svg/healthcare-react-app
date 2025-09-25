import React, { useEffect, useState } from "react";
import BillingPieChart from '../Dashboard/PieChart';
import { readExcelFile } from "./ExcelToJson";


function Dashboard() {
  const [buildTotal, setBuildTotal] = useState(0);
  const [insuredTotal, setInsuredTotal] = useState(0);
    const [insuredAdju, setInsuredAdju] = useState(0);


  useEffect(() => {
  const loadData = async () => {
    const data = await readExcelFile();

    // Helper to clean currency string → number
    const parseCurrency = (value) => {
      if (!value) return 0;
      return parseFloat(
        value.replace(/[$,]/g, "") // remove $ and commas
      );
    };

    const buildSum = data.reduce(
      (sum, row) => sum + parseCurrency(row["Billed Amount"]),
      0
    );

    const insuredSum = data.reduce(
      (sum, row) => sum + parseCurrency(row["Insurance Payments"]),
      0
    );

      const insuredAdju = data.reduce(
      (sum, row) => sum + parseCurrency(row["Insurance Adjustments"]),
      0
    );

    setBuildTotal(buildSum);
    setInsuredTotal(insuredSum);
    setInsuredAdju(insuredAdju)
  };

  loadData();
}, []);



  return (
    <div className="" style={{paddingTop:"65px"}}>
        <div className="container mt-5">
            <div className="contant " style={{  color:"#0D6EFD", paddingBottom:"20px"}}>
                    <h2 style={{fontWeight:700,}}>Metrics</h2>    
            </div>
            <div className="row">
                <div className="col-4">
                    <div className="card" style={{padding:"40px 30px", boxShadow:"0px 0px 5px #f6ab6eff"}}>
                        <h4><strong>Total Build Amount:</strong></h4>
                    <h5>${buildTotal}</h5>
                    </div>
                    
                </div>
        
                <div className="col-4">
                    <div className="card" style={{padding:"40px 30px", boxShadow:"0px 0px 5px #f6ab6eff"}}>
                        <h4><strong>Total Insured Payment:</strong></h4>
                        <h5>${insuredTotal}</h5>
                    </div>          
                </div>
                <div className="col-4">
                    <div className="card" style={{padding:"40px 30px", boxShadow:"0px 0px 5px #f6ab6eff"}}>
                        <h4><strong>Total Insured Adjustments:</strong></h4>
                        <h5>${insuredAdju}</h5>
                    </div>
                </div>
            </div>

            <div className="py-5 my-5">
                <div className="contant " style={{  color:"#0D6EFD", paddingBottom:"20px"}}>
                    <h2 style={{fontWeight:700,}}>Visualization</h2>    
                </div>
            
            <div className="d-flex justify-content-center">
                <BillingPieChart billedAmount={buildTotal} insurancePayments={insuredTotal} />
                </div>

            </div>        
        </div>
    </div>
   
  );
}

export default Dashboard;