require("dotenv").config();
const app = require("./app");

const port = process.env.PORT || 8004;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});