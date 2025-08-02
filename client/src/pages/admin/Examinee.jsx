import React, { useState } from 'react';

const Examinee = () => {
  const [examinees, setExaminees] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    qualification: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setExaminees([...examinees, formData]);
    setFormData({
      name: '',
      email: '',
      college: '',
      qualification: '',
    });
  };

  const handleDelete = (index) => {
    const updated = examinees.filter((_, i) => i !== index);
    setExaminees(updated);
  };

  return (
    <div className="container mt-5">
      {/* Form */}
      <div className="card shadow mb-4" style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div className="card-body">
          <h4 className="card-title mb-4 text-center">Add Examinee</h4>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                placeholder="Enter name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">College</label>
              <input
                type="text"
                className="form-control"
                name="college"
                placeholder="Enter college"
                value={formData.college}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Qualification</label>
              <input
                type="text"
                className="form-control"
                name="qualification"
                placeholder="Enter qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Add Examinee
            </button>
          </form>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <h5 className="mb-3">Examinee List</h5>
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>SN</th>
              <th>Name</th>
              <th>Email</th>
              <th>College</th>
              <th>Qualification</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {examinees.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No examinees added yet.
                </td>
              </tr>
            ) : (
              examinees.map((exam, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{exam.name}</td>
                  <td>{exam.email}</td>
                  <td>{exam.college}</td>
                  <td>{exam.qualification}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(index)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Examinee;