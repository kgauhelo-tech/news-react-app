import styles from "./Header.module.css";
import { Search } from "../search/Search";
import { Navigation } from "../navigation/Navigation";
import type { RefObject } from "react";
import { Text } from "../text/Text";

type headerProps = {
  onSearch: () => void;
  searchRef: RefObject<HTMLInputElement | null>;
};

export const Header: React.FC<headerProps> = ({ onSearch, searchRef }) => {
  return (
    <div className={styles["header"]}>
      <div className={styles["logo"]}>
        <Text type="primary-heading">
          News Crunch
          </Text>
          </div>
      <div className={styles["navigation-search"]}>
        <Search onSearch={onSearch} searchRef={searchRef}></Search>
        <Navigation></Navigation>
      </div>
    </div>
  );
};
