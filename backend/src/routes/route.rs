use axum::{Json, Router, extract::{Query, State}, response::IntoResponse, routing::{self, get}};
use reqwest::{Client, StatusCode};
use serde_json::json;
use crate::{handlers::{self, courses::{get_courses, get_programs}, query::{FindByIdQueryRequest, extract_course, extract_program, extract_student}, students::{create_student, get_student_by_id, get_students}}, models::{Course, CreateProgramRequest, CreateStudentRequest, DegreeProgram, Student, app_state::{ApiState, AppState}}, responses::api_response::ApiResponse};


pub fn get_routes(app_state: AppState)-> Router{

    let router: Router = Router::new()

        .route("/health",routing::get(handlers::health))
        .route("/test",routing::post(test_create_student_request))

        //student endpoints
        .route("/students",routing::get(list_students))
        .route("/student",routing::get(student_by_id))
        .route("/create-student",routing::post(create_student_request))

        //courses endpoints
        .route("/courses", get(list_courses))

        //program endpoints
        .route("/programs", routing::get(list_programs))
        
        .route("/json", get(json))
        
        .with_state(app_state);
    
    router
}

async fn create_student_request(
    State(app_state): State<ApiState>,
    Json(input): Json<CreateStudentRequest>) -> ApiResponse{

    let sparql_result = match create_student(app_state.client, &input).await{
        Ok(response) => {
            let json_response = json!({"status":StatusCode::OK.to_string(),"message":response});
            tracing::info!("{}",json_response);
            response
        },
        Err(err) => {
            tracing::error!("SPARQL Query Failed: {}", err);
            format!("SPARQL Query Failed: {}", err)
        }
    };
    
    let result = app_state.database_collections.create_student(Student::from_create_student_request(&input)).await.unwrap();


    ApiResponse::Data(sparql_result,result.inserted_id)
}

async fn test_create_student_request(Json(input): Json<CreateProgramRequest>) -> String {
    tracing::info!("{}",json!(input));
    format!("program: {}, credits: {}",input.program_name,input.total_credits_required)
}

async fn list_students(State(api_state):State<ApiState>) -> ApiResponse{
    let body = match get_students(api_state.client).await{
        Ok(sparql_response) => {
            let response: Vec<Student> = sparql_response
                .results
                .bindings
                .iter()
                .filter_map(extract_student)
                .collect();

            let json_response = json!({"status":StatusCode::OK.to_string(),"message":format!("{} students retrieved",response.len())});
            tracing::info!("{}",json_response);
            ApiResponse::StudentData(response)
        },
        Err(err) =>{ 
            tracing::error!("SPARQL Query Failed: {}", err);
            ApiResponse::Error(format!("SPARQL Query Failed: {}", err))
        },
    };

    body

}

async fn student_by_id(
    State(api_state):State<ApiState>,
    Query(request) :Query<FindByIdQueryRequest>
) -> impl IntoResponse{
    let result = match get_student_by_id(api_state.client,request.id).await{
        Ok(response) => {
            let student: Student = response
                .results
                .bindings
                .iter()
                .filter_map(extract_student)
                .last()
                .unwrap();

            tracing::info!("{}",json!({"status":200}));
            ApiResponse::Student(student)
        },
        Err(err) => {
            tracing::error!("SPARQL Query Failed: {}", err);
            ApiResponse::Error(format!("SPARQL Query Failed: {}", err))
        }
    };

    result
}

async fn json() -> Json<serde_json::Value> {
    Json(json!({"name":"dami"}))
}

async fn list_courses(
    State(api_state):State<ApiState>) -> ApiResponse{
    let body = match get_courses(api_state.client).await{
        Err(err) =>{ 
            tracing::error!("SPARQL Query Failed: {}", err);
            ApiResponse::Error(format!("SPARQL Query Failed: {}", err))
        },
        Ok(api_response) => {
            let response:Vec<Course> = api_response.results
                .bindings
                .iter()
                .filter_map(extract_course)
                .collect();
            let json_response = json!({"status":StatusCode::OK.to_string(),"message":format!("{} courses retrieved",response.len())});
            tracing::info!("{}",json_response);
            ApiResponse::CourseData(response)
        },
    };

    body   
}

async fn list_programs(
    State(api_state):State<ApiState>) -> ApiResponse{
    let body = match get_programs(api_state.client).await{
        Err(err) =>{ 
            tracing::error!("SPARQL Query Failed: {}", err);
            ApiResponse::Error(format!("SPARQL Query Failed: {}", err))
        },
        Ok(api_response) => {
            let response:Vec<DegreeProgram> = api_response.results
                .bindings
                .iter()
                .filter_map(extract_program)
                .collect();
            let json_response = json!({"status":StatusCode::OK.to_string(),"message":format!("{} programs retrieved",response.len())});
            tracing::info!("{}",json_response);
            ApiResponse::DegreeProgramData(response)
        },
    };

    body   
}