export const allowRoles = (...roles)=>{
  return (req, res, next) => {
  if(!roles.includes(req.body.role)) {
    return res.status(403).json({message: "Access denied"});
  }
  next();
};
}

