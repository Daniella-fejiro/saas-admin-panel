import { useState, useEffect } from "react";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [editId, setEditId] = useState(null);
  const [showmodal, setShowmodal] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects"));
    if (storedProjects) {
      setProjects(storedProjects);
    }
  }, []);

  // Save to localStorage whenever projects change
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE
      const updatedProjects = projects.map((project) =>
        project.id === editId
          ? { ...project, name, description, status }
          : project
      );

      setProjects(updatedProjects);
      setEditId(null);
    } else {
      // CREATE
      const newProject = {
        id: Date.now(),
        name,
        description,
        status,
      };

      setProjects([...projects, newProject]);
    }

    // Clear form
    setName("");
    setDescription("");
    setStatus("Pending");
  };

  const handleEdit = (project) => {
    setName(project.name);
    setDescription(project.description);
    setStatus(project.status);
    setEditId(project.id);
    setShowmodal(true)
  };

  const handleDelete = (id) => {
    const filteredProjects = projects.filter(
      (project) => project.id !== id
    );
    setProjects(filteredProjects);
  };

  return (
    <div className="projects">
        <div className="header">
            <h2>Projects</h2>
            <button className="createformbtn" onClick={() => setShowmodal(true)}>{showmodal? "Close Form" : "Create Project"}</button>
        </div>
      
      {/* FORM */}
      { showmodal &&(
        <div className="modaloverlay">
          <div className="modal">
              <h3>{editId? "Edit Project" : "Create Project"}</h3>
              <form onSubmit={(e) => {handleSubmit(e); setShowmodal(false)}}>
                <input
                  type="text"
                  placeholder="Project Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <textarea
                  placeholder="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  ></textarea>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
                <div className="formbtns">
                  <button type="submit">
                      {editId ? "Update Project" : "Add Project"}
                  </button>
                  <button type="button" className="cancelbtn" onClick={() => {setShowmodal(false); setEditId(null)}}>
                    Cancel
                  </button>
                </div>
                
            </form>

          </div>
        </div>)}
      
      {/* LIST */}
      <div className="projectsbox">
        {projects.map((project) => (
            <div key={project.id} className="project-card">
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <p>Status: {project.status}</p>

                <button className="editbtn projbtn" onClick={() => handleEdit(project)}>Edit</button>
                <button className="projbtn delbtn" onClick={() => handleDelete(project.id)}>Delete</button>
            </div>
      ))}
      </div>
      
    </div>
  );
};

export default Projects;