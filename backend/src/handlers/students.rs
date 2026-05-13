use reqwest::{Client,header::{ACCEPT, CONTENT_TYPE}};
use crate::{handlers::{get_sparql_query, query::{SparqlQueryRequest, SparqlResponse}}, models::CreateStudentRequest,services::ontology::{BASE_CLASS, BASE_PROPERTY, REPOSITORY_PATH}};

pub async fn create_student(client:Client,request:&CreateStudentRequest) -> anyhow::Result<String>{
    let query_string = format!{r#"
        PREFIX class: <{}>
        PREFIX property: <{}>

        INSERT DATA {{
            <http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/#{}> a class:Student;
            property:hasStudentName "{}";
            property:hasMatricNumber "{}";
            property:belongsToProgram "{}";
            property:belongsToDepartment "{}";
            property:hasCurrentGPA {};
            property:hasCumulativeGPA {};
            property:matriculationDate "{}";
            property:expectedGraduationDate "{}";
            property:hasLevel "{}".
        }}

    "#,BASE_CLASS,BASE_PROPERTY,
        request.uri_name(),
        request.get_name(),
        request.get_matric(),
        request.get_program(),
        request.get_department(),
        request.get_gpa(),
        request.get_cgpa(),
        request.get_matriculation_date(),
        request.get_graduation_date(),
        request.get_level()
    };

    let sparl_query_request = SparqlQueryRequest::new(query_string);
    let response = client
        .post(format!("{}/statements",&REPOSITORY_PATH))
        .body(sparl_query_request.query)
        .header(CONTENT_TYPE, "application/sparql-update")
        .header(ACCEPT, "application/json")
        .send()
        .await?
        .text()
        .await?;

    Ok(response)
}

pub async fn get_students(client: Client) -> anyhow::Result<SparqlResponse>{

    let query_string = format!{r#"
        Prefix class: <{}>
        Prefix property: <{}>

        SELECT DISTINCT ?name ?matric_number ?program_id ?department_id ?current_gpa 
        ?cumulative_current_gpa ?matriculation_date ?expected_graduation_date ?level  {{
            ?name a class:Student;

            OPTIONAL {{?name property:hasMatricNumber ?matric_number}}
            OPTIONAL {{?name property:belongsToProgram ?program_id}}
            OPTIONAL {{?name property:belongsToDepartment ?department_id}}
            OPTIONAL {{?name property:hasCurrentGPA ?current_gpa}}
            OPTIONAL {{?name property:hasCumulativeGPA ?cumulative_current_gpa}}
            OPTIONAL {{?name property:matriculationDate ?matriculation_date}}
            OPTIONAL {{?name property:expectedGraduationDate ?expected_graduation_date}}
            OPTIONAL {{?name property:hasLevel ?level}}
        }}

    "#,BASE_CLASS,BASE_PROPERTY};

    let response = get_sparql_query(client,query_string).await;
    Ok(response)
}

pub async fn get_student_by_id(client: Client,id:String) -> anyhow::Result<SparqlResponse>{
    let query = format!(r#"
        Prefix class: <{}>
        Prefix property: <{}>
        PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

        SELECT DISTINCT ?name ?matric_number ?program_id ?department_id ?current_gpa 
        ?cumulative_current_gpa ?matriculation_date ?expected_graduation_date ?level  {{
            ?name a class:Student;
                property:hasMatricNumber "{}".

            OPTIONAL {{?name property:hasMatricNumber ?matric_number}}
            OPTIONAL {{?name property:belongsToProgram ?program_id}}
            OPTIONAL {{?name property:belongsToDepartment ?department_id}}
            OPTIONAL {{?name property:hasCurrentGPA ?current_gpa}}
            OPTIONAL {{?name property:hasCumulativeGPA ?cumulative_current_gpa}}
            OPTIONAL {{?name property:matriculationDate ?matriculation_date}}
            OPTIONAL {{?name property:expectedGraduationDate ?expected_graduation_date}}
            OPTIONAL {{?name property:hasLevel ?level}}
        }}

    "#,BASE_CLASS,BASE_PROPERTY,id);

    let response = get_sparql_query(client,query).await;
    
    Ok(response)
}