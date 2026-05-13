use anyhow::Ok;
use reqwest::{Client, header::{ACCEPT, CONTENT_TYPE}};

use crate::{handlers::{get_sparql_query, query::SparqlResponse}, services::ontology::REPOSITORY_PATH};

pub async fn get_courses(client:Client)->anyhow::Result<SparqlResponse>{
    let query = format!(r#"

        PREFIX property: <http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/>
        PREFIX class: <http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/#>
        
        SELECT ?URI ?course_code ?course_title ?credit_value ?offered_in_term ?description {{
            ?URI a class:Course;
                property:hasCourseCode ?course_code;
                property:hasCourseTitle ?course_title;
                property:hasCreditUnits ?credit_value;
                property:offeredInTerm ?offered_in_term;
                #property:hasPrerequisite ?prerequisites;
                property:hasCourseDescription ?description.
        }}
    "#);

    let response = get_sparql_query(client, query).await;

    Ok(response)
}

pub async fn get_programs(client:Client)-> anyhow::Result<SparqlResponse>{
    let query = format!(r#"
        PREFIX property: <http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/>
        PREFIX class: <http://www.semanticweb.org/tachtwitch/ontologies/2026/1/COLCOM/#>
        SELECT ?URI ?program_name ?program_code ?program_duration ?min_credits_requiremnts ?min_gpa_requiremnts {{
            ?URI a class:DegreeProgram;
                property:hasProgramName ?program_name;
                property:hasProgramCode ?program_code;
                property:hasProgramDuration ?program_duration;
                property:minimumGPAtoGraduate ?min_gpa_requiremnts;
                property:minimumCreditsToGraduate ?min_credits_requiremnts;
        }}
    "#);

    Ok(get_sparql_query(client, query).await)
}