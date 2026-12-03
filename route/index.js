const express = require("express");
const app = express();
const PORT = 8000;

const userRoute = require('./routes/User')
const commentsRoute = require('./routes/User')

app.use("/user", useRoute);
app.use("/comments", commentsRoute);

app.listen(PORT, () => {
    console.log("Server running");
});