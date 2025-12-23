import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);//users data and dynamic data
  const [alldata, setAllData] = useState([]);//copy of actual data
  const [posts, setPosts] = useState([]);// posts data

  const [roles, setRoles] = useState([]);//unique roles
  const [cities, setCities] = useState([]);//unique cities

  const [filterRole, setFilterRole] = useState("all");//filter by role
  const [filterCity, setFilterCity] = useState("all");//filter by city
  const [sortOption, setSortOption] = useState("default");// sorting

  const navigate = useNavigate();

  
  useEffect(() => {
    axios
      .get("http://localhost:5000/users")
      .then((res) => {
        setData(res.data);
        setAllData(res.data);

        
        const uniqueRoles = [...new Set(res.data.map((u) => u.role.toLowerCase()))];
        const uniqueCities = [...new Set(res.data.map((u) => u.city.toLowerCase()))];

        setRoles(uniqueRoles);
        setCities(uniqueCities);
      })
      .catch((err) => console.log(err));
  }, []);

  
  useEffect(() => {
    axios
      .get("http://localhost:5000/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  }, []);

  
  const deleteUser = (id) => {
    if (window.confirm("Would you like to delete?")) {
      axios.delete("http://localhost:5000/users/" + id).then(() => {
        axios.get("http://localhost:5000/users").then((res) => {
          setData(res.data);
          setAllData(res.data);
          const uniqueRoles = [...new Set(res.data.map((u) => u.role))];
          const uniqueCities = [...new Set(res.data.map((u) => u.city))];
          setRoles(uniqueRoles);
          setCities(uniqueCities);
        });
      });
    }
  };

  
  const getsUserLikes = (uid) => {
    const userPosts = posts.filter((p) => Number(p.authorId) === Number(uid));
    return userPosts.reduce((sum, p) => sum + p.likes, 0);
  };


  const searchElement = (v) => {
    const searchValue = v.toLowerCase();
    if (searchValue === "") {
      setData(alldata);
    } else {
      const filtered = alldata.filter((s) =>
        s.name.toLowerCase().includes(searchValue)
      );
      setData(filtered);
    }
  };

 
  const filterUser = () => {
    let filtered = [...alldata];

    if (filterRole !== "all") {
      filtered = filtered.filter((user) => user.role.toLowerCase() === filterRole.toLowerCase());
    }

    if (filterCity !== "all") {
      filtered = filtered.filter((user) => user.city.toLowerCase() === filterCity.toLowerCase());
    }

    if (sortOption === "nameAsc") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "nameDesc") {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortOption === "ageAsc") {
      filtered.sort((a, b) => a.age - b.age);
    } else if (sortOption === "ageDesc") {
      filtered.sort((a, b) => b.age - a.age);
    }

    setData(filtered);
  };

  useEffect(() => {
    filterUser();
  }, [filterRole, filterCity, sortOption]);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">List of Users</h2>

      <div className="d-flex gap-3 mb-3">
        <input
          type="text"
          className="form-control w-auto"
          placeholder="Search by name"
          onChange={(e) => searchElement(e.target.value)}
        />

        <select
          className="form-select w-auto"
          onChange={(e) => setFilterRole(e.target.value)}
        >
          <option value="all">All Roles</option>
          {roles.map((role, index) => (
            <option key={index} value={role}>
              {role}
            </option>
          ))}
        </select>

        <select
          className="form-select w-auto"
          onChange={(e) => setFilterCity(e.target.value)}
        >
          <option value="all">All Cities</option>
          {cities.map((city, index) => (
            <option key={index} value={city}>
              {city}
            </option>
          ))}
        </select>

        <select
          className="form-select w-auto"
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="nameAsc">Name (A to Z)</option>
          <option value="nameDesc">Name (Z to A)</option>
          <option value="ageAsc">Age (Low to High)</option>
          <option value="ageDesc">Age (High to Low)</option>
        </select>

        <Link to="/create" className="btn btn-primary">
          Add User
        </Link>
      </div>

      <table className="table table-striped ">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Role</th>
            <th>City</th>
            <th>Likes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.name}</td>
              <td>{d.email}</td>
              <td>{d.age}</td>
              <td>{d.role}</td>
              <td>{d.city}</td>
              <td>{getsUserLikes(d.id)}</td>
              <td>
                <Link to={`/user/Details/${d.id}`} className="btn btn-warning btn-sm me-2">
                  Details
                </Link>
                <Link to={`/user/${d.id}`} className="btn btn-warning btn-sm me-2">
                  Edit
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteUser(d.id)}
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

export default Home;
