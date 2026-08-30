use anyhow::{Context, Result};
use reqwest::Client;
use serde::{Deserialize, Serialize};
use std::path::Path;
use tokio::fs;

use crate::project::{AssetInfo, CharacterInfo};

#[derive(Debug, Serialize, Deserialize)]
struct OllamaRequest {
    model: String,
    prompt: String,
    stream: bool,
}

#[derive(Debug, Serialize, Deserialize)]
struct OllamaResponse {
    response: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct OllamaModelList {
    models: Vec<OllamaModel>,
}

#[derive(Debug, Serialize, Deserialize)]
struct OllamaModel {
    name: String,
}

const OLLAMA_BASE_URL: &str = "http://localhost:11434";

fn http_client() -> Result<Client> {
    Client::builder()
        .timeout(std::time::Duration::from_secs(120))
        .build()
        .context("Failed to build HTTP client")
}

pub async fn list_available_models() -> Result<Vec<String>> {
    let client = http_client()?;
    let response = client
        .get(format!("{}/api/tags", OLLAMA_BASE_URL))
        .send()
        .await
        .context("Failed to reach Ollama – is it running?")?;

    let model_list: OllamaModelList = response
        .json()
        .await
        .context("Failed to parse Ollama model list")?;

    Ok(model_list.models.into_iter().map(|m| m.name).collect())
}

pub async fn test_connection(model_name: &str) -> Result<bool> {
    let client = http_client()?;
    let res = client
        .post(format!("{}/api/generate", OLLAMA_BASE_URL))
        .json(&OllamaRequest {
            model: model_name.to_string(),
            prompt: "Hello".to_string(),
            stream: false,
        })
        .send()
        .await;

    Ok(res.map(|r| r.status().is_success()).unwrap_or(false))
}

/// Public helper used by other modules (e.g. renpy.rs) to generate text.
pub async fn call_ai_text(prompt: &str) -> Result<String> {
    call_ollama("llama2", prompt).await
}

async fn call_ollama(model: &str, prompt: &str) -> Result<String> {
    let client = http_client()?;
    let res = client
        .post(format!("{}/api/generate", OLLAMA_BASE_URL))
        .json(&OllamaRequest {
            model: model.to_string(),
            prompt: prompt.to_string(),
            stream: false,
        })
        .send()
        .await
        .context("Failed to send request to Ollama")?;

    let body: OllamaResponse = res
        .json()
        .await
        .context("Failed to parse Ollama response")?;

    Ok(body.response)
}

pub async fn generate_character(description: &str, project_path: &str) -> Result<CharacterInfo> {
    let prompt = format!(
        "Create a Ren'Py visual novel character based on this description: {description}\n\
         Respond with JSON only, no markdown fences:\n\
         {{\"name\": \"...\", \"personality\": \"...\", \"description\": \"...\"}}"
    );

    // Try Ollama first; fall back to a deterministic placeholder so the app works offline
    let json_str = call_ollama("llama2", &prompt)
        .await
        .unwrap_or_else(|_| {
            format!(
                r#"{{"name":"Character","personality":"Friendly","description":"{description}"}}"#
            )
        });

    let parsed: serde_json::Value =
        serde_json::from_str(json_str.trim()).unwrap_or(serde_json::json!({
            "name": "Character",
            "personality": "Mysterious",
            "description": description
        }));

    let id = uuid::Uuid::new_v4().to_string();
    let character = CharacterInfo {
        id: id.clone(),
        name: parsed["name"]
            .as_str()
            .unwrap_or("Character")
            .to_string(),
        description: parsed["description"]
            .as_str()
            .unwrap_or(description)
            .to_string(),
        personality: parsed["personality"]
            .as_str()
            .unwrap_or("Friendly")
            .to_string(),
        image_path: None,
    };

    // Persist the character
    let chars_path = Path::new(project_path).join("characters.json");
    let mut chars: Vec<serde_json::Value> = if chars_path.exists() {
        let data = fs::read_to_string(&chars_path).await?;
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        Vec::new()
    };
    chars.push(serde_json::to_value(&character)?);
    fs::write(&chars_path, serde_json::to_string_pretty(&chars)?).await?;

    Ok(character)
}

pub async fn generate_image(
    prompt: &str,
    image_type: &str,
    project_path: &str,
) -> Result<AssetInfo> {
    // Placeholder: actual image generation would call a diffusion model API.
    // We create an asset entry that records the intent so the UI stays functional.
    let id = uuid::Uuid::new_v4().to_string();
    let file_name = format!("{}.png", id);
    let relative_path = format!("game/images/{}", file_name);

    let asset = AssetInfo {
        id: id.clone(),
        name: format!("{} image", image_type),
        asset_type: "image".to_string(),
        path: relative_path.clone(),
        metadata: serde_json::json!({
            "prompt": prompt,
            "image_type": image_type,
            "generated": false,
            "placeholder": true
        }),
    };

    crate::assets::register_asset(project_path, &serde_json::to_value(&asset)?).await?;

    Ok(asset)
}

pub async fn generate_audio(
    prompt: &str,
    audio_type: &str,
    project_path: &str,
) -> Result<AssetInfo> {
    // Placeholder: actual audio generation would call a TTS / music API.
    let id = uuid::Uuid::new_v4().to_string();
    let file_name = format!("{}.ogg", id);
    let relative_path = format!("game/audio/{}", file_name);

    let asset = AssetInfo {
        id: id.clone(),
        name: format!("{} audio", audio_type),
        asset_type: "audio".to_string(),
        path: relative_path.clone(),
        metadata: serde_json::json!({
            "prompt": prompt,
            "audio_type": audio_type,
            "generated": false,
            "placeholder": true
        }),
    };

    crate::assets::register_asset(project_path, &serde_json::to_value(&asset)?).await?;

    Ok(asset)
}
