import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema({
    patientDetails: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient'
    },
    treatedByDoctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor'
    },
    diagnosis: {
        type: String,
        required: true
    },
    prescriptionDetails: [
        {
            type: String
        }
    ],
    dateOfVisit: {
        type: Date
    },
    remarks: {
        type: String
    }
}, { timestamps: true });

export const MedicalRecord = mongoose.model('MedicalRecord', medicalRecordSchema);