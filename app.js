const express = require("express");
const _ = require("lodash");

const app = express();
app.use(express.json());

// Vulnerable endpoint
app.post("/merge", (req, res) => {
    let defaultObj = {
        role: "user",
        permissions: []
    };

    // ❌ Vulnerable: prototype pollution via lodash.merge
    let merged = _.merge(defaultObj, req.body);

    res.json({
        status: "merged",
        result: merged
    });
});

// Safe endpoint (for comparison)
app.post("/safe-merge", (req, res) => {
    let defaultObj = {
        role: "user",
        permissions: []
    };

    // ✅ Safe approach
    let merged = Object.assign({}, defaultObj, req.body);

    res.json({
        status: "safe",
        result: merged
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});