import React from "react";
import styles from "./Text.module.css";

type textProps = {
  type: "title" | "primary-heading" | "secondary-heading" | "paragraph";
  children: React.ReactNode;
};

export const Text: React.FC<textProps> = ({ type, children }) => {
  if (type === "title") {
    return <h1 className={styles["title"]}>{children}</h1>;
  }
  if (type === "primary-heading") {
    return <h2 className={styles["primary-heading"]}>{children}</h2>;
  }
  if (type === "secondary-heading") {
    return <h3 className={styles["secondary-heading"]}>{children}</h3>;
  }
  if (type === "paragraph") {
    return <p className={styles["paragraph"]}>{children}</p>;
  }
  return <div>Text</div>;
};
