import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
    const enrollUserInCourse = (userId, courseId) => {
        const { enrollments } = db;
        const newEnrollment = { _id: uuidv4(), user: userId, course: courseId };
        db.enrollments = [...enrollments, newEnrollment];
        return newEnrollment;
    };

    const unenrollUserFromCourse = (userId, courseId) => {
        db.enrollments = db.enrollments.filter(
            (e) => !(e.user === userId && e.course === courseId),
        );
    };

    return { enrollUserInCourse, unenrollUserFromCourse };
}