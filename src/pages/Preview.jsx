import React, { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import Swal from "sweetalert2";
import { deleteTask, getTask, updateTask } from "../services/Allapi";
import { FaTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";

const Preview = () => {
  const [list, setList] = useState([]);
  useEffect(() => {
    loadTasks();
  }, []);
  const loadTasks = async () => {
    const response = await getTask();

    if (response.status === 200) {
      setList(response.data);
    } else {
      Swal.fire({
        title: "Failed to fetch tasks",
        icon: "error",
        draggable: false,
      });
    }
  };
  const delTask = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This task will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      draggable: false,
    });
    if (result.isConfirmed) {
      const response = await deleteTask(id);
      if (response.status == 200) {
        Swal.fire("Deleted!", "Task has been deleted.", "success");
        loadTasks();
      } else {
        Swal.fire("Error!", "Failed to delete task.", "error");
      }
    }
  };
  const handleUpdate = async (item) => {
    const { value: newName } = await Swal.fire({
      title: "Edit",
      text: "Edit your task",
      input: "text",
      inputValue: item.name,
      showCancelButton: true,
    });
    if (newName) {
      const response = await updateTask(item.id, { name: newName });
      if (response.status == 200) {
        Swal.fire("Success", "Task Deleted Successfully", "success");
        loadTasks();
      } else {
        Swal.fire("error", "Something went wrong!", "error");
      }
    }
  };

  return (
    <>
      <Box
        sx={{
          width: "60%",
          margin: "50px auto",
          textAlign: "center",
        }}
      >
        <h1 className="fw-bold mb-4"> All Tasks</h1>

        {list.length > 0 ? (
          list.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#f8f9fa",
                padding: "10px 20px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            >
              <span style={{ fontSize: "18px" }}>{item.name}</span>
              <div className="d-flex justifycontent-center gap-2">
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => delTask(item.id)}
                >
                  Delete <FaTrashAlt style={{ fontSize: "18px" }} />
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => handleUpdate(item)}
                >
                  Update <FaEdit style={{ fontSize: "18px" }} />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p>No tasks available</p>
        )}
      </Box>
    </>
  );
};

export default Preview;
