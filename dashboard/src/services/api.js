import axios from "axios";

const BASE = "http://localhost:5000";

export const getEvents = async () => {
  try {
    const res = await axios.get(`${BASE}/events`);
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return JSON.parse(localStorage.getItem("events_cache")) || [];
  }
};

export const getFrames = async () => {
  try {
    const res = await axios.get(`${BASE}/frames`);
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
};
