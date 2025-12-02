import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const staffSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: 6
    },
    contactNumber: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        trim: true,
        required: true
    },
    position: {
        type: String,
        required: true,
        trim: true
    },
    dob: {
        type: Date,
        required: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        required: true
    },
    age: {
        type: Number,
        trim: true,
        required: true
    },
    joiningDate: {
        type: Date,
        default: Date.now(),
    },
    note: {
        type: String,
        trim: true,
    },
    identityProof: {
        type: String,
        trim: true,
        required: true,
    },
    pastExperianceInYears: {
        type: Number,
        required: true,
    },
    photo: {
        type: String,
        required: true,
    },
    skills: {
        type: [String],
    },
    salary: {
        type: Number,
        required: true,
    },
    groth: {
        incrementDate: {
            type: Date,
        },
        incrementAmount: {
            type: Number,
        },
        note: {
            type: String,
            trim: true,
        }
    }
})

staffSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, Number(process.env.BCRYPT_SALT_ROUNDS));
});

staffSchema.methods.comparePassword = async function (loginFormPassword) {
    return await bcrypt.compare(loginFormPassword, this.password);
};

const Staff = mongoose.model("Staff", staffSchema);

export default Staff;