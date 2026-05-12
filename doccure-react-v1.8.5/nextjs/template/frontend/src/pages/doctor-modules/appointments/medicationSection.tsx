"use client";
import CommonSelect from "@/components/common-select/commonSelect";
import Link from "next/link";
import { useState } from "react";

type Props = {
  Type?: any[];
};

const MedicationSectionComponent = ({ Type = [] }: Props) => {
  // eslint-disable-next-line react-hooks/purity
  const [rows, setRows] = useState<number[]>([Date.now()]);

  const addRow = () => {
    setRows([...rows, Date.now()]);
  };

  const removeRow = (id: number) => {
    setRows(rows.filter((row) => row !== id));
  };

  return (
    <div className="start-appointment-set">
      <div className="form-bg-title">
        <h5>Medications</h5>
      </div>

      <div className="row meditation-row">
        {rows.map((id, index) => (
          <div className="col-md-12" key={id}>
            <div className="d-flex flex-wrap medication-wrap align-items-center">
              <div className="input-block input-block-new">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" />
              </div>

              <div className="input-block input-block-new">
                <label className="form-label">Type</label>
                <CommonSelect
                  options={Type}
                  className="select"
                  defaultValue={Type && Type.length > 0 ? Type[0] : undefined}
                />
              </div>

              <div className="input-block input-block-new">
                <label className="form-label">Dosage</label>
                <input type="text" className="form-control" />
              </div>

              <div className="input-block input-block-new">
                <label className="form-label">Duration</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="1-0-0"
                />
              </div>

              <div className="input-block input-block-new">
                <label className="form-label">Duration</label>
                <select className="select form-control">
                  <option>Select</option>
                  <option>Not Available</option>
                </select>
              </div>

              <div className="input-block input-block-new">
                <label className="form-label">Instruction</label>
                <input type="text" className="form-control" />
              </div>

              {/* Delete */}
              {rows.length > 1 && (
                <div className="delete-row">
                  <Link
                    href="#"
                    className="delete-btn delete-medication trash text-danger"
                    onClick={(e) => {
                      e.preventDefault();
                      removeRow(id);
                    }}
                  >
                    <i className="fa-solid fa-trash-can" />
                  </Link>
                </div>
              )}
            </div>

            {/* Add New — ONLY on last row */}
            {index === rows.length - 1 && (
              <div className="add-new-med text-end mb-4">
                <Link
                  href="#"
                  className="add-medical more-item mb-0"
                  onClick={(e) => {
                    e.preventDefault();
                    addRow();
                  }}
                >
                  Add New
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicationSectionComponent;
