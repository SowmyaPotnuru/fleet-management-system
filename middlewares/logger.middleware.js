import fs from "fs";

export const logger = (req, res, next) => {
  const log =`${req.metod} ${req.url} ${new Date().toISOString()}\n`;
  fs.appendFileSync("logs.txt",log);
  next();
};