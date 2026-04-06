export const alumni = [
  { id:1, name:"Priya Sharma", batch:"2018", company:"Google", role:"Senior SDE", domain:"Software Engineering", skills:["React","Node.js","System Design"], avatar:"PS", color:"blue", verified:true, mentees:5, bio:"5 years at Google, passionate about distributed systems." },
  { id:2, name:"Arjun Mehta", batch:"2017", company:"Microsoft", role:"Product Manager", domain:"Product Management", skills:["Agile","Roadmapping","Analytics"], avatar:"AM", color:"green", verified:true, mentees:3, bio:"PM at Microsoft, love helping students break into product roles." },
  { id:3, name:"Divya Nair", batch:"2019", company:"Flipkart", role:"Data Scientist", domain:"Data Science", skills:["Python","ML","SQL"], avatar:"DN", color:"purple", verified:false, mentees:0, bio:"Working on recommendation systems at Flipkart." },
  { id:4, name:"Rahul Verma", batch:"2016", company:"Amazon", role:"SDE-III", domain:"Software Engineering", skills:["Java","AWS","Microservices"], avatar:"RV", color:"amber", verified:true, mentees:7, bio:"Cloud architect at Amazon, ex-startup founder." },
  { id:5, name:"Sneha Pillai", batch:"2020", company:"Zomato", role:"UX Designer", domain:"Design", skills:["Figma","UX Research","Prototyping"], avatar:"SP", color:"teal", verified:true, mentees:2, bio:"Designing food experiences at Zomato." },
];
 
export const students = [
  { id:1, name:"Aditya Kumar", year:"3rd Year", branch:"CSE", skills:["Python","React"], interests:["ML","Web Dev"], avatar:"AK", color:"blue" },
  { id:2, name:"Meera Iyer", year:"4th Year", branch:"ECE", skills:["Embedded C","IoT"], interests:["Hardware","Robotics"], avatar:"MI", color:"purple" },
  { id:3, name:"Karthik Raj", year:"2nd Year", branch:"CSE", skills:["Java","DSA"], interests:["Product","Startups"], avatar:"KR", color:"green" },
];
 
export const mentorshipRequests = [
  { id:1, studentId:1, studentName:"Aditya Kumar", alumniId:1, alumniName:"Priya Sharma", topic:"Career guidance for SWE roles", status:"pending", date:"2024-01-10" },
  { id:2, studentId:2, studentName:"Meera Iyer", alumniId:4, alumniName:"Rahul Verma", topic:"Internship referral at Amazon", status:"approved", date:"2024-01-08" },
  { id:3, studentId:3, studentName:"Karthik Raj", alumniId:2, alumniName:"Arjun Mehta", topic:"Breaking into Product Management", status:"pending", date:"2024-01-12" },
];
 
export const opportunities = [
  { id:1, postedBy:"Priya Sharma", company:"Google", type:"Internship", role:"SWE Intern", domain:"Software Engineering", deadline:"2024-02-15", date:"2024-01-05" },
  { id:2, postedBy:"Rahul Verma", company:"Amazon", type:"Full-time", role:"SDE-I", domain:"Software Engineering", deadline:"2024-02-28", date:"2024-01-08" },
  { id:3, postedBy:"Arjun Mehta", company:"Microsoft", type:"Internship", role:"PM Intern", domain:"Product Management", deadline:"2024-03-01", date:"2024-01-10" },
];
 
export const projects = [
  { id:1, title:"Smart Campus IoT System", team:["Meera Iyer","Raj Patel","Asha Singh"], mentor:"Dr. Ramesh Kumar", progress:72, status:"on-track", lastUpdate:"2024-01-12", milestones:[{name:"Requirement Analysis",done:true},{name:"Hardware Prototype",done:true},{name:"Software Integration",done:false},{name:"Testing & Demo",done:false}] },
  { id:2, title:"Alumni Connect App", team:["Aditya Kumar","Priya R"], mentor:"Dr. Sunita Verma", progress:45, status:"at-risk", lastUpdate:"2024-01-09", milestones:[{name:"UI Design",done:true},{name:"Backend API",done:false},{name:"Integration",done:false},{name:"Deployment",done:false}] },
  { id:3, title:"AI-based Crop Disease Detection", team:["Karthik Raj","Nisha Mohan","Dev Shah"], mentor:"Dr. Anand Kumar", progress:90, status:"ahead", lastUpdate:"2024-01-13", milestones:[{name:"Dataset Collection",done:true},{name:"Model Training",done:true},{name:"Web Interface",done:true},{name:"Final Report",done:false}] },
  { id:4, title:"Blockchain Voting System", team:["Ravi S","Tanya M"], mentor:"Dr. Priya Das", progress:20, status:"delayed", lastUpdate:"2024-01-05", milestones:[{name:"Research",done:true},{name:"Smart Contract",done:false},{name:"Frontend",done:false},{name:"Testing",done:false}] },
];
 
export const reviews = [
  { id:1, projectId:1, reviewer:"Dr. Ramesh Kumar", date:"2024-01-10", rating:4, feedback:"Good progress on hardware. Improve software documentation.", status:"reviewed" },
  { id:2, projectId:2, reviewer:"Dr. Sunita Verma", date:"2024-01-09", rating:2, feedback:"Backend is significantly delayed. Need to pick up pace.", status:"reviewed" },
  { id:3, projectId:3, reviewer:"Dr. Anand Kumar", date:"2024-01-13", rating:5, feedback:"Excellent work! Model accuracy is impressive. Prepare for final demo.", status:"reviewed" },
];