# Data Modelling for Backend with Mongoose 

This repository contains my learning and practical implementation of **Data Modelling for Backend Development with Mongoose**.

Before jumping into backend development, I learned the importance of first understanding and structuring the data an application needs — identifying **entities**, **fields**, **data types**, **validations**, and **relationships**. Designing these data models gives a developer a rough blueprint of the backend and makes implementation easier.

For this learning journey, I followed a learn-by-building approach and explored data modelling through practical examples such as:
- 📝 Todo App
- 🛒 E-commerce App
- 🏥 Hospital Management System


## 📚 What I Learned
- Creating **Schemas** and **Models** using Mongoose
- Defining data types and validations using properties like `type`, `required`, `unique`, `default`, etc.
- Using `timestamps: true` for automatic `createdAt` and `updatedAt` fields
- Using `enum` to restrict fields to predefined values such as `Pending`, `Cancelled`, and `Delivered`
- Creating relationships between models using `ObjectId` and `ref`
- Creating and reusing **sub-schemas** for specific use cases
- Understanding **embedded documents** and relationships between entities
- Understanding how external services like **Cloudinary** and **AWS S3** can be used for image/file storage while storing their URLs in MongoDB


## 🧩 Schema vs Model
***Schema*** → Defines the structure, data types, validation rules, and defaults of a document.

***Model*** → A compiled version of the schema that provides the interface to interact with the corresponding MongoDB collection.

### Example: Referencing Another Model
```js
const orderSchema = new mongoose.Schema({ 
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User" 
    } 
});
```

### Example: Reusable Sub-Schema
In the Hospital Management System, a doctor can work in multiple hospitals. I used a separate sub-schema to store the hospital reference and the doctor's working hours:

```js
const doctorTimingSchema = new mongoose.Schema({
    hospitalName: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hospital'
    },
    workingHours: {
        type: String,
        required: true
    }
});
```

This sub-schema can then be used inside the main `doctorSchema` like:
```js
const doctorSchema = new mongoose.Schema({
    worksInHospitals: {
        type: [doctorTimingSchema]
    }
});
```


## 📌 Tech Stack
- Node.js
- Mongoose
- JavaScript


## 📝 Final Note
This repo is about learning ***data modelling*** by building practical backend applications and understanding how different data structures and relationships are designed using Mongoose.

I built this repo by learning from the official Mongoose documentation and applying the concepts through practical backend projects.

The focus throughout this repo is *learning by building*, *experimenting*, and *understanding the reasoning behind the data models*, rather than simply copying schema definitions.