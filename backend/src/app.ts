import { Server } from "./server";
import { AppRoutes } from "./routes";
import sequelizeConnection from "./conf/sequelize.connection";
import dotenv from "dotenv";
dotenv.config();

const port = Number(process.env.PORT || 3000);
const origin = process.env.ORIGIN
  ? process.env.ORIGIN.split(",").map((value) => value.trim()).filter(Boolean)
  : ["http://localhost:5173", "http://localhost:5174"];

async function main() {
  try {
    await sequelizeConnection.connect();
    const server = new Server({ port, routes: AppRoutes.router, origin });
    server.start();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

main();
