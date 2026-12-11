import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import clayful from "clayful/client-js";
import requestAxios from "clayful/plugins/request-axios";
import axios from "axios";
import "./css/auth.css";

clayful.config({
  client:
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpZCI6IjBkZTBlMGFhNDU1MzZhNzFkOTZlMGU1NDQwZWJmMDkwZDUzNDVjMWQyZTdkMWQzOGYwMWFjZGZiYzlhNmEzN2EiLCJyb2xlIjoiY2xpZW50IiwiaWF0IjoxNjQxMDY5ODI4LCJzdG9yZSI6IkJVTFpRQzRENEg5WS5HOEtNWlVSNkJaTjgiLCJzdWIiOiJUS0JQTExVREJTRUUifQ.yvSdhxGsmmDFkKTjYz_evG3tQOBf5z45oj10t06vuoM",
});

clayful.install("request", requestAxios(axios));

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
