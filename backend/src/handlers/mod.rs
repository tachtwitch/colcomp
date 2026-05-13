use axum::Json;
use reqwest::header::{ACCEPT, CONTENT_TYPE};
use serde_json::json;

use crate::services::ontology::REPOSITORY_PATH;

pub mod courses;
pub mod enrollment;
pub mod students;
pub mod query;

pub async fn health() -> Json<serde_json::Value> {
    Json(json!({"status":"healthy","service":"colcom-backend"}))
}

pub async fn get_sparql_query(client:reqwest::Client,query:String) -> query::SparqlResponse{
    let request = client
        .post(REPOSITORY_PATH)
        .body(query)
        .header(CONTENT_TYPE, "application/sparql-query")
        .header(ACCEPT, "application/json")
        .send()
        .await;

    match request{ 
        Ok(response) =>{
            if !response.status().is_success(){

                let err = &response.text().await.unwrap_or_default();
                panic!("get_sparql error: {}",err);
            }
            
            match response.json::<query::SparqlResponse>()
            .await{
                Ok(r) => r,
                Err(err) => panic!("get_sparql error: {}",err),
            }
        },
        Err(err) => {
            let response = json!({"status":err.status().unwrap().to_string()});
            tracing::error!("{}",response);
            panic!("{}", format!("{} ocurred while sending request",err))
        }
    }
}