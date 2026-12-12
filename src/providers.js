import { getRegisteredUsers } from "./utils/userStorage";

const providers = [
    {
        id: 1,
        name: "Merry Grace",
        designation: "Data Analyst",
        location: "Chicago, IL",
        email: "merry@example.com",
        linkedIn: "https://www.linkedin.com/",
        teach: "Python, SQL",
        learn: "Java, JavaScript",
        timeZone: "America/Chicago",
        availability: [
            {
                day: "Monday",
                startTime: "17:00",
                endTime: "19:00"
            },
            {
                day: "Wednesday",
                startTime: "18:00",
                endTime: "20:00"
            },
            {
                day: "Saturday",
                startTime: "10:00",
                endTime: "12:00"
            }
        ]
    },
    {
        id: 2,
        name: "John Smith",
        designation: "Frontend Developer",
        location: "Dallas, TX",
        email: "john@example.com",
        linkedIn: "https://www.linkedin.com/",
        teach: "JavaScript, React, .net",
        learn: "Python, Spanish",
        timeZone: "America/Chicago",
        availability: [
            {
                day: "Tuesday",
                startTime: "17:00",
                endTime: "19:00"
            },
            {
                day: "Sunday",
                startTime: "10:00",
                endTime: "12:00"
            }
        ]
    },
    {
        id: 3,
        name: "Mahendra Phatangare",
        designation: "Software Developer",
        location: "St. Louis, MO",
        email: "mahendra@example.com",
        linkedIn: "https://www.linkedin.com/",
        teach: "Java, Photoshop, JavaScript",
        learn: "React, Python",
        timeZone: "America/Chicago",
        availability: [
            {
                day: "Friday",
                startTime: "18:00",
                endTime: "20:00"
            },
            {
                day: "Saturday",
                startTime: "09:00",
                endTime: "11:00"
            }
        ]
    },
    {
        id: 4,
        name: "Sarah Johnson",
        designation: "Software Engineer",
        location: "Seattle, WA",
        email: "sarah@example.com",
        linkedIn: "https://www.linkedin.com/",
        teach: "Spanish, OOPS",
        learn: "Spring Boot, JavaScript, French",
        timeZone: "America/Los_Angeles",
        availability: [
            {
                day: "Monday",
                startTime: "16:00",
                endTime: "18:00"
            },
            {
                day: "Thursday",
                startTime: "17:00",
                endTime: "19:00"
            }
        ]
    },
    {
        id: 5,
        name: "Niraj Kumar",
        designation: "Cloud Engineer",
        location: "Austin, TX",
        email: "niraj@example.com",
        linkedIn: "https://www.linkedin.com/",
        teach: "AWS, PostgreSQL",
        learn: "Java, Python",
        timeZone: "America/Chicago",
        availability: []
    }
];

// Story 9 - Add registered users to existing user collection
const registeredUsers = getRegisteredUsers();

registeredUsers.forEach((user) => {

    // Do not include password information in provider profiles
    const { passwordHash, ...profile } = user;

    providers.push(profile);
});

export default providers;