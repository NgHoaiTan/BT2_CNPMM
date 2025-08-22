const User = require("../models/User");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.render("home", { users });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
};

exports.getNewUserForm = (req, res) => {
  res.render("user_form", { user: {}, action: "/users" });
};

// Chi tiết user
exports.getUserDetail = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).send("User không tồn tại");
    res.render("user_detail", { user });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
};

// Form edit user
exports.getEditUserForm = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.render("user_form", { user, action: `/users/${user._id}?_method=PUT` });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
};

// Cập nhật user
exports.updateUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    await User.findByIdAndUpdate(req.params.id, { name, email, password, age });
    res.redirect(`/users/${req.params.id}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
};

// Xóa user
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
};

// Tạo user mới và lưu DB
exports.createUser = async (req, res) => {
  try {
    const { name, email, password,age  } = req.body;

    // Lưu vào DB
    const newUser = await User.create({ name, email, password, age });

    console.log("User mới đã lưu:", newUser);

    res.redirect("/");
  } catch (err) {
    console.error("Lỗi khi tạo user:", err);
    res.status(500).send("Lỗi server");
  }
};
