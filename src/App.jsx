import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import React from "react";
import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import HomeCards from "./Component/HomeCards";
import JobListings from "./Component/JobListings";
import ViewAllJobs from "./Component/ViewAllJobs";

import MainLayout from "./Layout/MainLayout";
import HomePage from "./Pages/HomePage";
import NotFoundPage from "./Pages/NotFoundPage";
import JobsPage from "./Pages/JobsPage";
import ReadMore, { jobLoader } from "./Pages/ReadMore";
import AddJobPage from "./Pages/AddJobPage";
import EditJobPage from "./Pages/EditJobPage";

const App = () => {
  const addJob = async (newJob) => {
    const res = await fetch("http://localhost:8000/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    });
    const data = await res.json();
    return data;
  };

  const deleteJob = async (id) => {
    const res = await fetch(`http://localhost:8000/jobs/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    return data;
  };

  const editJob = async (updatedJob) => {
    const res = await fetch(`http://localhost:8000/jobs/${updatedJob.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedJob),
    });
    const data = await res.json();
    return data;
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob} />} />
        <Route
          path="/job/:id"
          element={<ReadMore deleteJobSubmit={deleteJob} />}
          loader={jobLoader}
        />

        <Route
          path="/add-job/:id"
          element={<EditJobPage UpdateJobSubmit={editJob} />}
          loader={jobLoader}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  );

  return (
    <>
      {/* <Navbar />
      <Hero />
      <HomeCards />
      <JobListings />
      <ViewAllJobs /> */}

      <RouterProvider router={router} />
    </>
  );
};

export default App;
