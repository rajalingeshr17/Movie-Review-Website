import React from "react";
import pagenotfound from "../../public/pagenotfound.jpg";
import { useNavigate } from "react-router-dom";
export const PageNotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="container">
      <img src={pagenotfound} className="img-fluid" />
      <p className="text-center">
        <button onClick={()=>navigate("/")} className="btn btn-danger">
          Go to Home Page
        </button>
      </p>
    </div>
  );
};
