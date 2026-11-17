const Role = require("../modal/admin/roleModal");

// TEMPORARY hotfix-only: require role.name === "Admin". See hotfix README
// for why no permission key in the current PROD seed is safe to use here.
module.exports = async (req, res, next) => {

  try {

    if (!req.user || !req.user.role_id) {
      return res.status(403).json({
        message: "Permission denied"
      });
    }

    const role = await Role.findById(req.user.role_id);

    if (!role || role.name !== "Admin") {
      return res.status(403).json({
        message: "Permission denied"
      });
    }

    if (String(role.organization_id) !== String(req.user.organization_id)) {
      return res.status(403).json({
        message: "Permission denied"
      });
    }

    req.role = role;

    next();

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
