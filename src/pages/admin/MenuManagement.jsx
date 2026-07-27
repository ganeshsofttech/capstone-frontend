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
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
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
    <div className="container-fluid py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          {/* Form Card */}
          <div className="card shadow-lg border-0 mb-4">
            <div className="card-body p-4">
              <h2 className="text-center text-primary mb-4">Menu Management</h2>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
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

                  {/* <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      name="category"
                      placeholder="Category"
                      value={formData.category}
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div> */}
                   <div className="col-md-6 mb-3">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Veg">🟢 Veg</option>
                    <option value="NonVeg">🔴 Non Veg</option>
                    <option value="Beverages">🥤 Beverages</option>
                    <option value="Desserts">🍰 Desserts</option>
                    <option value="Starters">🍽️ Starters</option>
                    <option value="Main Course">🍛 Main Course</option>
                  </select>
                  </div>
                </div>

                <div className="mb-3">
                  <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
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

                  <div className="col-md-6 mb-3">
                    {/* <label className="btn btn-outline-primary w-100"> */}
                    {/* {formData.image
                        ? formData.image
                        : "📷 Select Item Image"} */}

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
                    />
                    {/* </label> */}
                  </div>
                </div>

                <div className="form-check form-switch mb-4">
                  <input
                    type="checkbox"
                    name="availability"
                    checked={formData.availability}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        availability: e.target.checked,
                      })
                    }
                    className="form-check-input"
                  />

                  <label className="form-check-label fw-bold">Available</label>
                </div>

                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: "auto" }}
                  >
                    {editingId ? "Update Menu" : "Add Menu"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ width: "auto" }}
                      onClick={resetForm}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Table Card */}
          <div className="card shadow-lg border-0">
            <div className="card-body">
              <h4 className="mb-3">Menu List</h4>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-dark">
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
                        <td>
                          <span
                            className={`badge ${
                              menu.availability ? "bg-success" : "bg-danger"
                            }`}
                          >
                            {menu.availability ? "Yes" : "No"}
                          </span>
                        </td>

                        <td>
                          <div className="d-flex flex-nowrap">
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
                          </div>
                        </td>
                      </tr>
                    ))}

                    {menus.length === 0 && (
                      <tr>
                        <td colSpan="5" className="text-center text-muted">
                          No Menu Items Found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
