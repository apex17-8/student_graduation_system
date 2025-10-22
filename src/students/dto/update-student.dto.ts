import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create-student.dto';

// PartialType makes all fields optional for update
export class UpdateStudentDto extends PartialType(CreateStudentDto) {}
