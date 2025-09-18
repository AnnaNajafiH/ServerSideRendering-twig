import {
  getAllUsersService,
  createUserService,
  editUserService,
  singleUserService,
  deleteUserService,
} from "../services/userServices.js";

export const getAllUser = async (req, res) => {
  try {
    const users = await getAllUsersService();
    res.render("users/usersPage", { title: "See all Users here", users });
  } catch (err) {
    res.status(500).render("error", { title: "error", error: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const user = await createUserService(req.body);
    res.redirect("/users");
  } catch (err) {
    res
      .status(400)
      .render("users/createUser", {
        title: "Create new user",
        formData: req.body,
        error: err.message,
      });
  }
};

export const showCreateUserForm = (req, res) => {
  res.render("users/createUser", { title: "Create Nee User" });
};

export const getSingleUser = async (req, res) => {
  try {
    const user = await singleUserService(req.params.id);
    if(!user) return res.status(404).render("error", {error:"user not found"})
    res.render("users/detailedUser", { title: `See details of user here`, user });
  } catch (err) {
    res.status(500).render("error", { title: "error", error: err.message });
  }
};


export const editUser = async (req, res) => {
  try {
    const user = await editUserService(req.params.id, req.body);
    if(!user) return res.status(404).render("error", {error:"user not found"})
    res.redirect("/users")
  } catch (err) {
    res.status(500).render("error", { title: "error", error: err.message });
  }
};

export const ShowEditUserForm = async (req, res) => {
  try {
    const user = await singleUserService(req.params.id);
    if(!user) return res.status(404).render("error", {error:"user not found"})
    res.render("users/editUser", {title:"Edit User", user})
  } catch (err) {
    res.status(500).render("error", { title: "error", error: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await deleteUserService(req.params.id);
    if (!user)
      return res.status(404).render("error", { error: "user not found" });
    res.redirect("/users");
  } catch (err) {
    res.status(500).render("error", { title: "error", error: err.message });
  }
};
