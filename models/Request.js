
const express = require("express");
const router = express.Router();

// TEMP STORAGE (for learning)
// Later you can replace this with MongoDB model
let requests = [];

/**
 * @route   POST /requests
 * @desc    Create a new help request
 * @access  Private (JWT required)
 */
router.post("/",(req,res)=>{
  res.json({message:"Request created (auth removed temporarily)"

});

const newRequest = {
    id: Date.now(),
    title,
    description,
    userId: req.user.id,
  };

  requests.push(newRequest);

  res.status(201).json({
    message: "Request created successfully",
    request: newRequest,
  });
});

/**
 * @route   GET /requests
 * @desc    Get all help requests
 * @access  Public
 */
router.get("/", (req, res) => {
  res.status(200).json(requests);
});

module.exports = router;