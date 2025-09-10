import { IsUUID } from "class-validator";

export class FindeCurseDto{
    @IsUUID()
    courseId:string
} 