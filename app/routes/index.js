const express = require("express");
const UserRoutes = require("../modules/user/user.routes");
const RolePermissionRoutes = require("../modules/rolePermission/rolePermission.routes");
const NotificationRoutes = require("../modules/notification/notification.routes");

const router = express.Router();

const moduleRoutes = [
  { path: "/user", route: UserRoutes },
  { path: "/role-permissions", route: RolePermissionRoutes },
  { path: "/notifications", route: NotificationRoutes },
];

moduleRoutes.forEach(({ path, route }) => router.use(path, route));

module.exports = router;
