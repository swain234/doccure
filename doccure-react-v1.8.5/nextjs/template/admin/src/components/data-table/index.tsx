"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Select, Table } from "antd";
import type { DatatableProps } from "@/core/data/interface";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { TableRowSelection } from "antd/es/table/interface";

const { Option } = Select;

const Datatable: React.FC<DatatableProps> = ({
  columns,
  dataSource,
  Selection,
  searchText,
}) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [pageSize, setPageSize] = useState(10);
  const [current, setCurrent] = useState(1);

  const debouncedSearchText = useDebouncedValue(searchText, 300);

  /* ---------- Filtering ---------- */
  const filteredDataSource = useMemo(() => {
    if (!debouncedSearchText) return dataSource;
    return dataSource.filter((record) =>
      Object.values(record).some((field) =>
        String(field)
          .toLowerCase()
          .includes(debouncedSearchText.toLowerCase())
      )
    );
  }, [debouncedSearchText, dataSource]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrent(1);
  }, [debouncedSearchText]);

  /* ---------- Pagination ---------- */
  const paginatedData = useMemo(
    () =>
      filteredDataSource.slice(
        (current - 1) * pageSize,
        current * pageSize
      ),
    [filteredDataSource, current, pageSize]
  );

  /* ---------- Row Selection ---------- */
  const rowSelection: TableRowSelection<any> | undefined = Selection
    ? {
        selectedRowKeys,
        onChange: setSelectedRowKeys,
      }
    : undefined;

  /* ---------- Page Change ---------- */
  const handlePageChange = useCallback((page: number, size: number) => {
    setCurrent(page);
    setPageSize(size);
  }, []);

  return (
    <div className="row">
      {/* Table */}
      <Table
        className="table-nowrap mb-3"
        columns={columns}
        dataSource={paginatedData}
        rowSelection={rowSelection}
        pagination={false}
        scroll={{ y: 600 }}   // ✅ Virtual scrolling (AntD native)
        rowHoverable={false}
      />

      {/* Page size */}
      <div className="col-md-6">
        <label>
          Showing
          <Select
            value={pageSize}
            onChange={(value) => handlePageChange(1, value)}
            style={{ width: 80, margin: "0 8px" }}
            size="small"
          >
            <Option value={10}>10</Option>
            <Option value={25}>25</Option>
            <Option value={50}>50</Option>
            <Option value={100}>100</Option>
          </Select>
          Results
        </label>
      </div>

      {/* Pagination */}
      <div className="col-md-6 d-flex justify-content-end">
        <nav>
          <ul className="pagination mb-0">
            <li className={`page-item ${current === 1 ? "disabled" : ""}`}>
              <a
                className="page-link"
                onClick={() => current > 1 && handlePageChange(current - 1, pageSize)}
              >
                Prev
              </a>
            </li>

            {Array.from(
              { length: Math.ceil(filteredDataSource.length / pageSize) },
              (_, i) => i + 1
            ).map((page) => (
              <li
                key={page}
                className={`page-item ${current === page ? "active" : ""}`}
              >
                <a
                  className="page-link"
                  onClick={() => handlePageChange(page, pageSize)}
                >
                  {page}
                </a>
              </li>
            ))}

            <li
              className={`page-item ${
                current === Math.ceil(filteredDataSource.length / pageSize)
                  ? "disabled"
                  : ""
              }`}
            >
              <a
                className="page-link"
                onClick={() =>
                  current <
                    Math.ceil(filteredDataSource.length / pageSize) &&
                  handlePageChange(current + 1, pageSize)
                }
              >
                Next
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default React.memo(Datatable);
