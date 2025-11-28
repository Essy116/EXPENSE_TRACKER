import React, { useState } from "react";

const ExpenseSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        className="border border-gray-300 px-4 py-2 rounded-md 
         
         focus:border-transparent
         hover:border-blue-500
         active:border-green-500"
        value={searchQuery}
        onChange={handleInputChange}
      />
    </div>
  );
};

export default ExpenseSearch;
