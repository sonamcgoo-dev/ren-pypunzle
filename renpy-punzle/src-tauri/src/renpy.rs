use anyhow::{Context, Result};
use std::path::Path;
use tokio::fs;

use crate::ai::call_ai_text;

/// Generate a Ren'Py script from a story prompt using the AI backend.
pub async fn generate_script(prompt: &str, project_path: &str) -> Result<String> {
    let generation_prompt = format!(
        "Write a Ren'Py visual novel script based on this story idea:\n{prompt}\n\n\
         Requirements:\n\
         - Use proper Ren'Py syntax\n\
         - Include a 'label start:' entry point\n\
         - Define any characters with 'define'\n\
         - Include dialogue, narration, and at least one choice menu\n\
         - End scenes with 'return'\n\
         Output only the Ren'Py script, no explanations."
    );

    // Try AI generation; fall back to a minimal valid script so the app remains usable offline
    let script = call_ai_text(&generation_prompt)
        .await
        .unwrap_or_else(|_| default_script(prompt));

    // Save the generated script into the project's game directory
    let scripts_dir = Path::new(project_path).join("game");
    fs::create_dir_all(&scripts_dir)
        .await
        .context("Failed to create game directory")?;

    let script_path = scripts_dir.join("script.rpy");
    fs::write(&script_path, &script)
        .await
        .context("Failed to write generated script")?;

    Ok(script)
}

fn default_script(prompt: &str) -> String {
    format!(
        r#"# Generated from: {prompt}

define e = Character("Narrator", color="#c8ffc8")

label start:

    e "This story begins..."

    menu:
        "Continue the adventure":
            jump chapter_one
        "End here":
            jump ending

label chapter_one:
    e "The adventure continues..."
    jump ending

label ending:
    e "The end. Thank you for playing!"
    return
"#
    )
}
