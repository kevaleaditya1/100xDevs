const { Router } = require("express");
const router = Router();
const userMiddleware = require("../middleware/user");
const { User } = require("../db");
const { Course } = require("../db");
// User Routes
router.post('/signup', (req, res) => {
    // Implement user signup logic
    const username = req.body.username;
    const password = req.body.password;
    User.create({
        username: username,
        password: password  
    })
    res.json({ message: "User created successfully" });
});

router.get('/courses', async (req, res) => {
    // Implement listing all courses logic
    const courses = await Course.find({});
    res.json({ courses });
});

router.post('/courses/:courseId', userMiddleware, async (req, res) => {
    // Implement course purchase logic
    const courseId = req.params.courseId;
    const username = req.headers.username;
    await User.updateOne({
        username: username 
    }, { 
        $push: { 
            purchasedcourse: courseId 
        } 
    })
    res.json({ message: "Course purchased successfully" });
});

router.get('/purchasedCourses', userMiddleware, async(req, res) => {
    // Implement fetching purchased courses logic
    const username = req.headers.username;
    const user=await User.findOne({
        username: username
    });
    const courses = await Course.find({
        _id:{
            $in: user.purchasedcourse
        }
    })
    res.json({courses: courses});
});
module.exports = router;