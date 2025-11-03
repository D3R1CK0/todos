import { Box, Button } from "@mui/material";
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import { FaCheck } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import Preview from "./Preview";
import { addTask } from "../services/Allapi";

const Home = () => {
  const [task, setTask] = useState("");

  const taskAdd = async () => {
    if (!task) {
      Swal.fire({
        title: "Please enter a task",
        icon: "error",
        draggable: false,
      });
      setTask("");
      return;
    }
    const response = await addTask({ name: task });
    if (response.status === 201) {
      Swal.fire({
        title: "Task Added Successfully",
        icon: "success",
        draggable: false,
      });
    } else {
      Swal.fire({
        title: "Failed To Add Task",
        icon: "error",
        draggable: false,
      });
    }
  };
  const Clear = () => {
    setTask("");
  };

  return (
    <>
      <h1 className="text-center mt-5 fs-1 fw-bold">TODO App</h1>

      <Box
        component="form"
        sx={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",

          "& > :not(style)": { m: 1, width: "40rem" },
        }}
        noValidate
        autoComplete="off"
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "baseline",
            width: "100%",
            gap: "10px",
          }}
        >
          <TextField
            id="outlined-basic"
            label="Enter Your Task"
            variant="outlined"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <FaCheck
            style={{ fontSize: "24px", color: "green", cursor: "pointer" }}
            onClick={taskAdd}
          />
          <ImCross
            style={{ fontSize: "24px", color: "red", cursor: "pointer" }}
            onClick={Clear}
          />
        </div>
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "center", marginTop: "10px" }}
      >
        <Button variant="outlined">
          <Link to="/Preview">View Task</Link>
        </Button>
      </Box>
    </>
  );
};

export default Home;
