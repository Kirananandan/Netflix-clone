import React, { useEffect, useRef, useState } from "react";
import "./TitleCard.css";
import cards_data from "../../assets/cards/Cards_data";
import { Link } from "react-router";
export const TitleCard = ({ title, category }) => {
  const [apiData, setData] = useState([]);
  const cardsRef = useRef();

  const url = `https://api.themoviedb.org/3/movie/${
    category ? category : "now_playing"
  }?language=en-US&page=1`;
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZGE2NTRhNjg4NTkwZGExMzU4ZmZmZTgxOTUzYTZmMSIsIm5iZiI6MTc2MTQ5NDg3Mi44NjUsInN1YiI6IjY4ZmU0NzU4ZTIwYWIzNjFhMWJiZjMyMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CL50Olj2lUTA_K_wZ0RdBoNwbAalepneC-WS2WcbRJ4",
    },
  };

  const handlewheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };
  useEffect(() => {
    fetch(url, options)
      .then((res) => res.json())
      .then((json) => setData(json.results))
      .catch((err) => console.error(err));
    cardsRef.current.addEventListener("wheel", handlewheel);
  }, []);
  return (
    <div className="titlecards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list " ref={cardsRef}>
        {apiData.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
