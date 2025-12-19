import { App } from "ovr";
import * as home from "@/server/routes";

const app = new App().use(home);

export default app;
