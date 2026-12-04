import React from "react";
import styles from "./SideBar.module.css";
import { Text } from "../text/Text";

type sidebarProps = {
  title: string;
  storyImage: string;
  date: string;
  onImageClick: () => void;
};

export const SideBar: React.FC<sidebarProps> = ({
  title,
  storyImage,
  date,
  onImageClick,
}) => {
  return (
    <div draggable={false} className={styles["side-bar-items"]}>
      <div className={styles["img-cont"]}>
        <img
          onClick={onImageClick}
          draggable={false}
          src={storyImage}
          alt="Image for this article"
        />
      </div>

      <div className={styles["text-cont"]}>
        <Text type="paragraph">
          <strong>{title}</strong>
        </Text>
        <Text type="paragraph">{date}</Text>
      </div>
    </div>
  );
};
