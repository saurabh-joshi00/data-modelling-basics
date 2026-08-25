import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema({
    patientDetails: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    treatedByDoctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Doctor',
        required: true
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
        type: Date,
        required: true
    },
    remarks: {
        type: String
    }
}, { timestamps: true });

export const MedicalRecord = mongoose.model('MedicalRecord', medicalRecordSchema);