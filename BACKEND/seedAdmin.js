require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./app/config/db");
const User = require("./app/models/User");

const seedAdmin = async () => {
    try {
        await connectDB();

        const adminExists = await User.findOne({
            email: "admin@gmail.com",
        });

        if (adminExists) {
            console.log("Admin already exists");
            process.exit();
        }

        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        await User.create({
            name: "System Admin",
            email: "admin@gmail.com",
            phone: "7872640492",
            department: "Administration",
            role: "Admin",
            password: hashedPassword,
            status: true,
            isFirstLogin: false,
        });

        console.log(" Admin Created Successfully");

        process.exit();

    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

seedAdmin();