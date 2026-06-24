import React from 'react'
import image from '../assets/news-logo-png-transparent.png'
const NewsItem = ({ title, description, url, src }) => {
  return (
    <div
      className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2"
      style={{ maxWidth: "345px" }}
    >
      <img
  src={src || image}
  onError={(e) => {
    e.target.src = image;
  }}
  style={{ height: "200px", width: "325px" }}
  className="card-img-top"
  alt="News"
/>

      <div className="card-body">
        <h5 className="card-title">
          {title ? title.slice(0, 50) : "No Title Available"}
        </h5>

        <p className="card-text">
          {description
            ? description.slice(0, 90)
            : "News information about current events. It is information about something that just happened."}
        </p>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsItem;