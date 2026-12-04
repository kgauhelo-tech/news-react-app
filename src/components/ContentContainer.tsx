import React from "react";

type containerProps = {
  children: React.ReactNode;
};

export const ContentContainer: React.FC<containerProps> = ({ children }) => {
  return (
    <div style={{ maxWidth: "1200px", margin: "auto", padding: "8px 0" }}>
      <div style={{ width: "90%", margin: "auto" }}>{children}</div>
    </div>
  );
};
