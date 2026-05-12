"use client";
import React, { useEffect, useCallback, useState } from "react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInputComponent: React.FC<SearchInputProps> = ({
  value,
  onChange,
}) => {
  const [localValue, setLocalValue] = useState(value);

  const debouncedValue = useDebouncedValue(localValue, 300);

  useEffect(() => {
    if (debouncedValue !== value) {
      onChange(debouncedValue);
    }
  }, [debouncedValue, value, onChange]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setLocalValue(e.target.value);
    },
    []
  );

  return (
    <div className="datatable-search">
      <input
        type="search"
        className="form-control form-control-sm"
        placeholder="Search"
        value={localValue}
        onChange={handleInputChange}
      />
    </div>
  );
};

export default React.memo(SearchInputComponent);
