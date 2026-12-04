import React, { useEffect, useState } from "react";
import type { story } from "../../types/types";
import { ContentContainer } from "../../components/ContentContainer";
import { useNavigate, useParams } from "react-router";
import { Text } from "../../components/text/Text";
import styles from "./ArticlePage.module.css";
import { ArrowLeft3Newicons } from "reicon-react";

type articlePageProps = { stories: story[] };

export const ArticlePage: React.FC<articlePageProps> = ({ stories }) => {
  const [story, setStory] = useState({
    id: 100,
    title: "",
    description: "",
    author: "",
    datePublished: "",
    urlImage: "",
    content: "",
    source: "",
  });
  const { id } = useParams();

  useEffect(() => {
    displayStory();
  }, []);

  const displayStory = () => {
    let index = -1;
    if (id) index = stories.findIndex((story) => `${story.id}` === id);

    if (index > -1) {
      setStory(stories[index]);
    }
  };

  const navigate = useNavigate();
  function handleNavigateBack() {
    navigate(-1);
  }

  return (
    <ContentContainer>
      <div className={styles["title-cont"]}>
        <Text type="title">News Crunch</Text>
      </div>

      <div className={styles["heading-container"]}>
        <div className={styles["left-cont"]}>
          <button onClick={handleNavigateBack}>
            <ArrowLeft3Newicons />
          </button>
          <Text type="primary-heading">{story.title}</Text>
        </div>
      </div>

      <div className={styles["image-cont"]}>
        <img src={story.urlImage} alt="" />
      </div>

      <div className={styles["text-cont"]}>
        <Text type="secondary-heading">{story.description}</Text>

        <div className={styles["row"]}>
          <Text type="paragraph">
            By <strong>{story.author}</strong>
          </Text>
          <Text type="paragraph">
            Time: <strong>{story.datePublished}</strong>
          </Text>
        </div>

        <div className={styles["content-cont"]}>
          <Text type="paragraph">
            {story.content}
            <br />
            <a
              href={story.source}
              style={{
                cursor: "pointer",
                color: "black",
                textDecoration: "none",
              }}
            >
              <strong>Read more</strong>
            </a>
          </Text>
        </div>
      </div>
    </ContentContainer>
  );
};
