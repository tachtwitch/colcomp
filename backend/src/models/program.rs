use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DegreeProgram {
    pub id: String,
    pub uri: String,
    pub program_name: String,
    pub total_credits_required: u32,
    //pub requirements: Vec<Requirement>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Requirement {
    pub id: String,
    pub r#type: RequirementType,
    pub description: String,
    pub value: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum RequirementType {
    Course,
    Credit,
    Skill,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CreateProgramRequest {
    pub program_name: String,
    pub total_credits_required: u32,
    pub requirements: Vec<Requirement>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UpdateProgramRequest {
    pub program_name: Option<String>,
    pub total_credits_required: Option<u32>,
    pub requirements: Option<Vec<Requirement>>,
}
