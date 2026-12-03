import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));