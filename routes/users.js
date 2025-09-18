import express from "express";
import {
  showCreateUserForm,
  createUser,
  getAllUser,
  getSingleUser,
  editUser,
  ShowEditUserForm,
  deleteUser,
} from "../controllers/userControllers.js";
const router = express.Router();


router.get("/new", showCreateUserForm);
router.post("/", createUser);
router.get("/", getAllUser);

router.get("/:id", getSingleUser);

router.get("/:id/edit", ShowEditUserForm);
router.put("/:id", editUser);

router.delete("/:id", deleteUser);
export default router;
