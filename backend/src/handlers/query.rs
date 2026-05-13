use std::collections::HashMap;
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use crate::{models::{Course, DegreeProgram, Enrollment, Student}, services::ontology::BASE_URL};

#[derive(Debug,Clone,Deserialize,Serialize)]
pub struct SparqlQueryRequest{
    pub query: String,
}

#[derive(Serialize,Deserialize)]
pub struct FindByIdQueryRequest{
    pub id: String,
}

#[derive(Debug, Deserialize,Serialize)]
pub struct SparqlResponse {
    pub head: Head,
    pub results: Results,
}

#[derive(Debug,Deserialize,Serialize)]
pub struct Head{
    pub vars: Vec<String>
}

#[derive(Debug, Deserialize,Serialize)]
pub struct Results {
    pub bindings: Vec<HashMap<String, SparqlTerm>>,
}

#[derive(Debug, Deserialize,Serialize)]
pub struct SparqlTerm {
    #[serde(rename = "type")]
    pub term_type: String, // "uri" or "literal"
    pub value: String,
}

impl SparqlQueryRequest{
    
    pub fn new(query_string:String) -> Self{
        SparqlQueryRequest{
            query : query_string
        }
    }
}

fn strip_uri_prefix(value: &str) -> String {
    let prefix = format!("{}/#", BASE_URL);
    if let Some(stripped) = value.strip_prefix(&prefix) {
        stripped.to_string()
    } else {
        value.to_string()
    }
}

pub fn extract_student(binding: &HashMap<String, SparqlTerm>) -> Option<Student> {
    let get_val = |key: &str| -> Option<String> {
        binding.get(key).map(|t| t.value.clone())
    };

    let get_uri_stripped = |key: &str| -> Option<String> {
        binding.get(key).map(|t| {
            if t.term_type == "uri" {
                strip_uri_prefix(&t.value)
            } else {
                t.value.clone()
            }
        })
    };

    let get_float = |key: &str| -> Option<f64> {
        binding.get(key).and_then(|t| t.value.parse::<f64>().ok())
    };

    // If we don't have a student URI, skip this row
    let student_uri = get_val("name")?;

    Some(Student {
        id: Uuid::new_v4().to_string(),
        student_uri,
        name: get_uri_stripped("name"),
        matric_number: get_val("matric_number"),
        //email: get_val("email"),
        department_id: get_uri_stripped("department_id"),
        program_id: get_uri_stripped("program_id"),
        current_gpa: get_float("current_gpa"),
        cumulative_current_gpa: get_float("cumulative_current_gpa"),
        level: get_uri_stripped("level"),
        //gender: get_val("gender"),
        matriculation_date: get_val("matriculation_date"),
        expected_graduation_date: get_val("expected_graduation_date"),
    })
}

pub fn extract_course(binding: &HashMap<String, SparqlTerm>) -> Option<Course> {
    let get_val = |key: &str| -> Option<String> {
        binding.get(key).map(|t| t.value.clone())
    };

    let get_uri_stripped = |key: &str| -> Option<String> {
        binding.get(key).map(|t| {
            if t.term_type == "uri" {
                strip_uri_prefix(&t.value)
            } else {
                t.value.clone()
            }
        })
    };

    let get_int = |key: &str| -> Option<u32> {
        binding.get(key).and_then(|t|{
            t.value.parse::<u32>().ok()
        })
    };

    // If we don't have a student URI, skip this row
    let course_uri = get_val("URI")?;

    Some(Course {
        id: Uuid::new_v4().to_string(),
        uri:Some(course_uri),
        course_code: get_uri_stripped("course_code"),
        title: get_val("course_title"),
        credit_value: get_int("credit_value"),
        offered_in_term: get_uri_stripped("offered_in_term"),
        //prerequisites: get_val("prerequisites"),
        description: get_val("description")
    })
}

pub fn extract_program(binding: &HashMap<String, SparqlTerm>) -> Option<DegreeProgram> {
    let get_val = |key: &str| -> Option<String> {
        binding.get(key).map(|t| t.value.clone())
    };

    let get_uri_stripped = |key: &str| -> Option<String> {
        binding.get(key).map(|t| {
            if t.term_type == "uri" {
                strip_uri_prefix(&t.value)
            } else {
                t.value.clone()
            }
        })
    };

    let get_int = |key: &str| -> Option<u32> {
        binding.get(key).and_then(|t|{
            t.value.parse::<u32>().ok()
        })
    };

    // If we don't have a student URI, skip this row
    let program_uri = get_val("URI")?;

    Some(DegreeProgram {
        id: Uuid::new_v4().to_string(),
        uri: program_uri,
        program_name: get_val("program_name").unwrap_or_default(), 
        total_credits_required: get_int("total_credits_required").unwrap_or_default() 
    })
}

pub fn extract_enrollment(binding: &HashMap<String, SparqlTerm>) -> Option<Enrollment> {
    let get_val = |key: &str| -> Option<String> {
        binding.get(key).map(|t| t.value.clone())
    };

    let get_uri_stripped = |key: &str| -> Option<String> {
        binding.get(key).map(|t| {
            if t.term_type == "uri" {
                strip_uri_prefix(&t.value)
            } else {
                t.value.clone()
            }
        })
    };

    // If we don't have a student URI, skip this row
    let enrollment_uri = get_val("URI")?;

    Some(Enrollment {
        id: Uuid::new_v4().to_string(),
        enrollment_uri: enrollment_uri,
        student_id: get_val("student_id").unwrap_or_default(),
        course_id: get_val("program_name").unwrap_or_default(), 
        term_id: get_val("total_credits_required").unwrap_or_default(),
        //status: get_val("enrollment_status").unwrap_or_default()
    })
}