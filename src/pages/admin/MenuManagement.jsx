import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function MenuManagement() {
  const [menus, setMenus] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    availability: true,
  });

  const fetchMenus = async () => {
    try {
      const { data } = await API.get("/api/menu");
      setMenus(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMenus();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const menuData = new FormData();

    menuData.append("name", formData.name);
    menuData.append("description", formData.description);
    menuData.append("price", formData.price);
    menuData.append("category", formData.category);
    menuData.append("availability", formData.availability);

    if (formData.image) {
      menuData.append("image", formData.image);
    }
    try {
      // if (editingId) {
      //   await API.put(`/api/menu/${editingId}`, formData);
      //   alert("Menu updated successfully");
      // } else {
      //   await API.post("/api/menu", formData);
      //   alert("Menu created successfully");
      // }
      if (editingId) {
        await API.put(`/api/menu/${editingId}`, menuData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        alert("Menu updated successfully");
      } else {
        await API.post("/api/menu", menuData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        alert("Menu created successfully");
      }
      resetForm();
      fetchMenus();
    } catch (error) {
      alert(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (menu) => {
    setEditingId(menu._id);

    setFormData({
      name: menu.name,
      description: menu.description,
      price: menu.price,
      category: menu.category,
      image: menu.image,
      availability: menu.availability,
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this menu item?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/api/menu/${id}`);

      setMenus((prev) => prev.filter((item) => item._id !== id));

      alert("Menu deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  const resetForm = () => {
    setEditingId(null);

    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      image: "",
      availability: true,
    });
  };

  return (
    <div className="container mt-4">
      <h2>Menu Management</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2">
          <input
            type="text"
            name="name"
            placeholder="Menu Name"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-2">
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-2">
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-2">
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-2">
          {/* <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="form-control"
          /> */}
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={(e) =>
              setFormData({
                ...formData,
                image: e.target.files[0],
              })
            }
            className="form-control"
          />
        </div>

        <div className="form-check mb-3">
          <input
            type="checkbox"
            name="availability"
            checked={formData.availability}
            onChange={handleChange}
            className="form-check-input"
          />

          <label className="form-check-label">Available</label>
        </div>

        <button type="submit" className="btn btn-primary me-2">
          {editingId ? "Update Menu" : "Add Menu"}
        </button>

        {editingId && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {menus.map((menu) => (
            <tr key={menu._id}>
              <td>{menu.name}</td>
              <td>{menu.category}</td>
              <td>₹{menu.price}</td>
              <td>{menu.availability ? "Yes" : "No"}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(menu)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(menu._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
