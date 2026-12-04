import { useEffect, useState } from "react";
import type { story } from "../../types/types";
import { useNavigate, useParams } from "react-router";
import { Text } from "../../components/text/Text";
import styles from "./SeearchResults.module.css";
import { ContentContainer } from "../../components/ContentContainer";
import { ArrowLeft3Newicons } from "reicon-react";

export const SearchResults = () => {
  const [stories, setStories] = useState<story[]>([]);

  const { query } = useParams();

  const getStories = async () => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    const fiveDays = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

    const url = `https://newsapi.org/v2/everything?q=${query}&from=${fiveDays}&sortBy=popularity&language=en&apiKey=7939cea41c2b41ec80b60330d74313f9`;
    const response = await fetch(url);
    if (!response.ok)
      throw new Error(`Failed to create the request ${response.status}`);

    const data: any = await response.json();
    if (data.articles.length > 0) {
      const storiesContainer: story[] = [];
      for (let i = 0; i < data.articles.length; i++) {
        const newStory: story = {
          id: i + 1,
          title: data.articles[i].title,
          description: data.articles[i].description,
          urlImage: data.articles[i].urlToImage,
          author: data.articles[i].author,
          datePublished: data.articles[i].publishedAt.slice(0, 10),
          content: data.articles[i].content,
          source: data.articles[i].url,
        };
        console.log(newStory.source);
        storiesContainer.push(newStory);
      }
      setStories(storiesContainer);
    }
  };

  useEffect(() => {
    getStories();
  }, []);

  const navigate = useNavigate();
  function handleNavigateBack() {
    navigate("/");
  }

  return (
    <>
      <ContentContainer>
        <div className={styles["heading-container"]}>
          <div className={styles["left-cont"]}>
            <button onClick={handleNavigateBack}>
              <ArrowLeft3Newicons />
            </button>
            <Text type="primary-heading">Search Results for {query}</Text>
          </div>
          <Text type="secondary-heading">Showing {stories.length} stories</Text>
        </div>

        <div className={styles["results-container"]}>
          {stories.map((story) => (
            <div className={styles["result"]} key={story.id}>
              <div className={styles["img-cont"]}>
                <img
                  src={story.urlImage}
                  alt="image to provide more context for the news"
                />
              </div>

              <div className={styles["story-info-cont"]}>
                <Text type="secondary-heading">{story.title}</Text>
                <div className={styles["minor-details-cont"]}>
                  <Text type="paragraph">
                    By: <strong>{story.author}</strong>
                  </Text>
                  <Text type="paragraph">{story.datePublished}</Text>
                </div>
              </div>

              <div className={styles["link-cont"]}>
                <a href={story.source} target="_blank">
                  Read Story
                </a>
              </div>
            </div>
          ))}
        </div>
      </ContentContainer>
    </>
  );
};
