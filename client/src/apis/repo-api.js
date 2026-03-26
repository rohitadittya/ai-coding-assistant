import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/assistant"
});

export const indexRepo = (path) => { return API.post("/", { path }) };

export const askQuestion = (question) => { return API.post("/ask", { question }) };

export const deleteRepo = (repo) => { return API.post("/delete-repo", { repo }) };