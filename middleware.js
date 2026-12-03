app.use((req, res, next) => {
    console.log("Request received");
    next();
})