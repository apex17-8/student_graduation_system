export class CreateStudentDto {
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: Date;
  course: string;
  yearOfStudy: string;
  gpa?: number;
}
