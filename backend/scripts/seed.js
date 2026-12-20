require("dotenv").config();
const mongoose = require("mongoose");
const CareerRole = require("../src/models/CareerRole");
const roles = [
 { title:"Frontend Developer", category:"Software Development", description:"Build accessible and responsive web interfaces.", skills:["html","css","javascript","react","git","testing"] },
 { title:"MERN Stack Developer", category:"Software Development", description:"Develop full-stack applications using MongoDB, Express, React and Node.js.", skills:["javascript","react","node.js","express","mongodb","rest api","git"] },
 { title:"Backend Developer", category:"Software Development", description:"Design APIs, services and database-backed systems.", skills:["javascript","node.js","express","mongodb","sql","rest api","testing"] },
 { title:"Data Analyst", category:"Data", description:"Turn data into useful business insights.", skills:["sql","excel","python","power bi","data analysis","communication"] },
 { title:"AI/ML Engineer", category:"Artificial Intelligence", description:"Build and evaluate machine-learning solutions.", skills:["python","sql","machine learning","data analysis","git"] },
 { title:"UI/UX Designer", category:"Design", description:"Create user-centred digital experiences.", skills:["figma","communication","html","css"] }
];
(async () => {
 await mongoose.connect(process.env.MONGO_URI);
 for (const role of roles) await CareerRole.findOneAndUpdate({ title: role.title }, role, { upsert: true, new: true });
 console.log(`Seeded ${roles.length} career roles`);
 await mongoose.disconnect();
})().catch(err => { console.error(err); process.exit(1); });
