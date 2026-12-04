import React, { useRef } from "react";
import styles from "./MainPage.module.css";
import { TopStory } from "../../components/topStoryInCategory/TopStory";
import { ContentContainer } from "../../components/ContentContainer";
import { SideBar } from "../../components/side-bar/SideBar";
import type { story } from "../../types/types";
import { useNavigate, useParams } from "react-router";
import { Header } from "../../components/header/Header";
import { Text } from "../../components/text/Text";

type mainPageProps = {
  topStory: story;
  sideStories: story[];
};

export const MainPage: React.FC<mainPageProps> = ({
  topStory,
  sideStories,
}) => {
  const searchRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();
  const { category } = useParams();

  const handleSearch = () => {
    const query = searchRef.current?.value;
    navigate(`/search-results/${query}`);
  };

  const navigateToStory = (id: number) => {
    navigate(`/article/${id}`);
  };

  return (
    <ContentContainer>
      <div className={styles["main-page-cont"]}>
        <Header onSearch={handleSearch} searchRef={searchRef}></Header>
        <div className={styles["stories-cont"]}>
          <div className={styles["top-story-cont"]}>
            <Text type="primary-heading">
              Top Story in {category ?? "health"}
            </Text>
            <div className={styles["main-story"]}>
              <TopStory
                onClick={() => navigateToStory(topStory.id)}
                story={topStory}
              />
            </div>
          </div>

          <div className={styles["side-bar"]}>
            <Text type="primary-heading">More Stories</Text>
            {sideStories
              .filter((sideStory) => sideStory.id !== 1)
              .map((sideStory) => (
                <div key={sideStory.id}>
                  {sideStory.id === 0 ? (
                    "Side stories were not loaded"
                  ) : (
                    <SideBar
                      key={sideStory.title}
                      title={sideStory.title}
                      storyImage={sideStory.urlImage}
                      onImageClick={() => navigateToStory(sideStory.id)}
                      date={sideStory.datePublished}
                    />
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </ContentContainer>
  );
};
