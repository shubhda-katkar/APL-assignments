import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Snackbar,
  Alert,
  Box,
  List,
  ListItem,
  TextField,
} from "@mui/material";

export default function ProfileFormMUI() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    college: "",
  });

  const [projects, setProjects] = useState([""]); // start with one empty project field

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleProjectChange = (index, value) => {
    const updatedProjects = [...projects];
    updatedProjects[index] = value;
    setProjects(updatedProjects);
  };

  const handleAddProject = () => {
    setProjects([...projects, ""]);
  };

  const handleRemoveProject = (index) => {
    const updatedProjects = [...projects];
    updatedProjects.splice(index, 1);
    setProjects(updatedProjects);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOpen(true);
    console.log("Form submitted:", { ...formData, projects });
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f3f4f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <form onSubmit={handleSubmit}>
        <Card
          sx={{
            maxWidth: 450,
            width: "100%",
            borderRadius: 3,
            boxShadow: 3,
            p: 2,
            textAlign: "center",
          }}
        >
          <Typography variant="h5" fontWeight="italic" mb={2}>
            Job Application Form
          </Typography>

          <TextField
            fullWidth
            margin="normal"
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          />

          <CardContent>
            <Box textAlign="left" mt={2}>
              <TextField
                fullWidth
                margin="dense"
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                margin="dense"
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                margin="dense"
                label="College"
                name="college"
                value={formData.college}
                onChange={handleChange}
              />
            </Box>

            <Box mt={3} textAlign="left">
              <Typography variant="h6">Projects</Typography>
              <List dense>
                {projects.map((project, index) => (
                  <ListItem
                    key={index}
                    sx={{ p: 0, display: "flex", alignItems: "center" }}
                  >
                    <TextField
                      fullWidth
                      margin="dense"
                      label={`Project ${index + 1}`}
                      value={project}
                      onChange={(e) =>
                        handleProjectChange(index, e.target.value)
                      }
                    />
                    <Button
                      onClick={() => handleRemoveProject(index)}
                      color="error"
                      sx={{ ml: 1 }}
                      disabled={projects.length === 1}
                    >
                      Remove
                    </Button>
                  </ListItem>
                ))}
              </List>
              <Button
                onClick={handleAddProject}
                variant="outlined"
                sx={{ mt: 1 }}
              >
                Add Project
              </Button>
            </Box>
          </CardContent>

          <CardActions>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              sx={{ borderRadius: 2 }}
            >
              Submit
            </Button>
          </CardActions>
        </Card>
      </form>

      <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
        <Alert severity="success" sx={{ width: "100%" }} onClose={handleClose}>
          Submitted!
        </Alert>
      </Snackbar>
    </Box>
  );
}