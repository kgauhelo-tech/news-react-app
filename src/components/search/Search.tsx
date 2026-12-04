import React, { type RefObject } from "react";
import styles from "./Search.module.css";
import { Search2 } from "reicon-react";

type searchProps = {
  searchRef: RefObject<HTMLInputElement | null>;
  onSearch: () => void;
};

export const Search: React.FC<searchProps> = ({ onSearch, searchRef }) => {
  return (
    <div className={styles.container}>
      <input type="text" placeholder="Search news..." ref={searchRef} />

      <div className={styles["search-icon-container"]} onClick={onSearch}>
        <Search2 className={styles["search-icon"]} />
      </div>
    </div>
  );
};
