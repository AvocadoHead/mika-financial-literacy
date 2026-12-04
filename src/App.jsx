import React from "react";
import { CourseProvider } from "./store.jsx";
import Trail from "./trail/Trail.jsx";

export default function App() {
  return <CourseProvider><Trail /></CourseProvider>;
}
