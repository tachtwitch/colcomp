export interface Student {
  id: string | null;
  student_uri: string;
  name: string;
  matric_number: string;
  program_id: string | null;
  current_total_units: number;
  department_id: string;
  current_gpa: number;
  cumulative_current_gpa: number;
  matriculation_date: string;
  expected_graduation_date: string;
  level: string;
}

export interface DegreeProgram{
    id: String,
    program_name: string,
    total_credits_required: number,
    requirements: Requirement[],
    level: string
}

export interface Requirement {
    id: string,
    type: RequirementType,
    description: string,
    value: string,
}

export enum RequirementType {
    Course,
    Credit,
    Skill,
}

export interface Course {
    id: string;
    course_code: string;
    title: string;
    credit_value: number;
    offered_in_semester: string;
    prerequisites: string[];
    program_id: string;
    level:number;
}