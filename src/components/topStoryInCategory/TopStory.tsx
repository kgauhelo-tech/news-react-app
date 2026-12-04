import React from "react";
import type { story } from "../../types/types";
import { Text } from "../text/Text";
import styles from "./TopStory.module.css";

type topStoryProps = {
  story: story;
  onClick: () => void;
};

export const TopStory: React.FC<topStoryProps> = ({ story, onClick }) => {
  return story ? (
    <div className={styles["top-story-cont"]}>
      <div
        style={{ cursor: "pointer" }}
        className={styles["img-cont"]}
        onClick={onClick}
      >
        <img
          draggable={false}
          src={story.urlImage}
          alt="Image to clarify the content"
        />
      </div>

      <div className={styles["text-cont"]}>
        <Text type="title">{story.title}</Text>
        <div className={styles["more-text"]}>
          <Text type="paragraph">{story.description}</Text>
          <div className={styles["row"]}>
            <Text type="paragraph">
              By <strong>{story.author}</strong>
            </Text>
            <Text type="paragraph">{story.datePublished}</Text>
          </div>
        </div>
        <div className={styles["link-cont"]}>
          <a target="_blank" href={story.source}>
            Read Story
          </a>
        </div>
      </div>
    </div>
  ) : (
    <Text type="secondary-heading">No story to show</Text>
  );
};
