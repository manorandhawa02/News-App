import React, { useState, useEffect } from "react";
import NewsItem from "./NewsItem";

const NewsBoard = ({ category }) => {
  const [articles, setArticles] = useState([]);

useEffect(() => {
  let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;

  console.log(url);

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      setArticles(data.articles || []);
    });
}, [category]);

  return (
    <div>
      <h2 className="text-center">
        Latest <span className="badge bg-danger">{category}</span> News
      </h2>

      {articles.length > 0 ? (
        articles.map((news, index) => (
          <NewsItem
            key={index}
            title={news.title}
            description={news.description}
            url={news.url}
            src={news.urlToImage}
          />
        ))
      ) : (
        <h3 className="text-center">Loading...</h3>
      )}
    </div>
  );
};

export default NewsBoard;