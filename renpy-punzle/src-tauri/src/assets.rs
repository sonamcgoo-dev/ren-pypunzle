use anyhow::{Context, Result};
use std::path::Path;
use tokio::fs;

pub async fn delete_asset(project_path: &str, asset_id: &str) -> Result<()> {
    // Load the assets manifest
    let assets_path = Path::new(project_path).join("assets.json");

    let data = fs::read_to_string(&assets_path)
        .await
        .context("Failed to read assets manifest")?;

    let mut assets: Vec<serde_json::Value> =
        serde_json::from_str(&data).context("Failed to parse assets manifest")?;

    // Find and remove the asset entry
    let mut removed_path: Option<String> = None;
    assets.retain(|a| {
        if a["id"].as_str() == Some(asset_id) {
            removed_path = a["path"].as_str().map(|s| s.to_string());
            false
        } else {
            true
        }
    });

    // Delete the asset file if it exists
    if let Some(path) = removed_path {
        let file_path = Path::new(project_path).join(&path);
        if file_path.exists() {
            fs::remove_file(&file_path)
                .await
                .with_context(|| format!("Failed to delete asset file: {}", path))?;
        }
    }

    // Write the updated manifest
    fs::write(
        &assets_path,
        serde_json::to_string_pretty(&assets).context("Failed to serialise assets")?,
    )
    .await
    .context("Failed to write updated assets manifest")?;

    Ok(())
}

pub async fn register_asset(
    project_path: &str,
    asset: &serde_json::Value,
) -> Result<()> {
    let assets_path = Path::new(project_path).join("assets.json");

    let mut assets: Vec<serde_json::Value> = if assets_path.exists() {
        let data = fs::read_to_string(&assets_path).await?;
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        Vec::new()
    };

    assets.push(asset.clone());

    fs::write(
        &assets_path,
        serde_json::to_string_pretty(&assets)?,
    )
    .await
    .context("Failed to write assets manifest")?;

    Ok(())
}
