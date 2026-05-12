"use client";
import DataTable from "@/components/data-table";
import { DataTablesData } from "@/core/data/json/dataTablesData";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import { useMemo } from "react";

const DataTableComponent = () => {
  interface DataRow {
    key: string;
    Name: string;
    Position: string;
    Office: string;
    Age: string;
    Start_date: string;
    Salary: string;
  }
  const data = DataTablesData;
  const columns = useMemo(
    () => [
      {
        title: "Name",
        dataIndex: "Name",
        sorter: (a: DataRow, b: DataRow) => a.Name.length - b.Name.length,
      },
      {
        title: "Position",
        dataIndex: "Position",
        sorter: (a: DataRow, b: DataRow) =>
          a.Position.length - b.Position.length,
      },
      {
        title: "Office",
        dataIndex: "Office",
        sorter: (a: DataRow, b: DataRow) => a.Office.length - b.Office.length,
      },
      {
        title: "Age",
        dataIndex: "Age",
        sorter: (a: DataRow, b: DataRow) => a.Age.length - b.Age.length,
      },
      {
        title: "Start date",
        dataIndex: "Start_date",
        sorter: (a: DataRow, b: DataRow) =>
          a.Start_date.length - b.Start_date.length,
      },
      {
        title: "Salary",
        dataIndex: "Salary",
        sorter: (a: DataRow, b: DataRow) => a.Salary.length - b.Salary.length,
      },
    ],
    []
  );

  const mappedColumns = useMemo(
    () =>
      columns.map((col: any, idx: number) => ({
        ...col,
        ID: idx.toString(),
        key: (col as any).dataIndex || idx.toString(),
      })),
    [columns]
  );
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col">
                <h3 className="page-title">Data Tables</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.adminDashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Data Tables</li>
                </ul>
              </div>
            </div>
          </div>
          {/* /Page Header */}
          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">Default Datatable</h4>
                  <p className="card-text">
                    This is the most basic example of the datatables with zero
                    configuration. Use the <code>.datatable</code> class to
                    initialize datatables.
                  </p>
                </div>
                <div className="card-body">
                  <div className="table-responsive">
                    <DataTable
                      columns={mappedColumns}
                      dataSource={data}
                      Selection={false}
                      searchText={""}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Main Wrapper */}
    </>
  );
};

export default DataTableComponent;
