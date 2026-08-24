import mongoose from "mongoose";

// Schema to track the working-hours of doctors in a hospital
// const doctorTimingSchema = new mongoose.Schema({
//     hospitalName: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'Hospital'
//     },
//     workingHours: {
//         type: String,
//         required: true
//     }
// });


// Main "Doctor" schema
const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    qualification: {
        type: String,
        required: true
    },
    experienceInYears: {
        type: Number,
        default: 0
    },
    specializedIn: [
        {
            type: String
        }
    ],
    salary: {
        type: String,
        required: true
    },
    worksInHospitals: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Hospital'
        }
    ]
}, { timestamps: true });

export const Doctor = mongoose.model('Doctor', doctorSchema);