import React, { useEffect, useState } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router";
export const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [apiData, setapidata] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  });
  const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZGE2NTRhNjg4NTkwZGExMzU4ZmZmZTgxOTUzYTZmMSIsIm5iZiI6MTc2MTQ5NDg3Mi44NjUsInN1YiI6IjY4ZmU0NzU4ZTIwYWIzNjFhMWJiZjMyMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CL50Olj2lUTA_K_wZ0RdBoNwbAalepneC-WS2WcbRJ4",
    },
  };
  useEffect(() => {
    fetch(url, options)
      .then((res) => res.json())
      .then((json) => setapidata(json.results[0]))
      .catch((err) => console.error(err));
  });

  return (
    <div className="player">
      <img
        src={back_arrow_icon}
        alt=""
        onClick={() => {
          navigate(-2);
        }}
      />
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};
