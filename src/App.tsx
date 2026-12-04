import { useEffect, useState } from "react";
import "./App.css";
import { Route, Routes, useLocation } from "react-router";
import type { story } from "./types/types";
import { MainPage } from "./pages/main-page/MainPage";
import { ArticlePage } from "./pages/article-page/ArticlePage";
import { SearchResults } from "./pages/search-results/SearchResults";
import PageNotFound from "./pages/404/PageNotFound";

function App() {
  const [stories, setStories] = useState<story[]>([]);
  const [currentTopStory, setCurrentTopStory] = useState<story>({
    id: 100,
    title: "",
    description: "",
    author: "",
    datePublished: "",
    urlImage: "https://placehold.co",
    content: "",
    source: "",
  });
  const [parameter, setParameter] = useState("health");
  let location = useLocation();

  const getStories = async () => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    const fiveDays = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

    const url = `https://newsapi.org/v2/everything?q=${parameter}&from=${fiveDays}&sortBy=popularity&language=en&apiKey=7939cea41c2b41ec80b60330d74313f9`;
    const response = await fetch(url);
    if (!response.ok)
      throw new Error(`Failed to create the request ${response.status}`);

    const data: any = await response.json();

    if (Array.isArray(data.articles) && data.articles.length > 0) {
      const storiesContainer = [];
      for (let i = 0; i <= 10; i++) {
        if (data.articles[i]) {
          storiesContainer.push({
            id: i + 1,
            title: data.articles[i].title,
            description: data.articles[i].description,
            author: data.articles[i].author,
            datePublished: data.articles[i].publishedAt.slice(0, 10),
            urlImage: data.articles[i].urlToImage,
            content: data.articles[i].content,
            source: data.articles[i].url,
          });
        }
      }
      setStories(storiesContainer);
      setCurrentTopStory(storiesContainer[0]);
    }
  };

  useEffect(() => {
    setParameter(
      location.pathname.split("/")[1] === ""
        ? "health"
        : location.pathname.split("/")[1],
    );
    getStories();
  }, [location]);

  return (
    <>
      <Routes>
        <Route
          path="/:category?"
          element={
            <MainPage
              topStory={currentTopStory}
              sideStories={stories.slice().reverse()}
            />
          }
        />
        <Route
          path="/article/:id"
          element={<ArticlePage stories={stories} />}
        />
        <Route path="/search-results/:query?" element={<SearchResults />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
