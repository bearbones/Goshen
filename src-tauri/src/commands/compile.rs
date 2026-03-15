use std::fs;
use std::path::PathBuf;
use std::process::Command;

#[tauri::command]
pub fn invoke_inform7_compiler(
    source_path: String,
    compiler_path: Option<String>,
) -> Result<String, String> {
    let source = PathBuf::from(&source_path);
    if !source.exists() {
        return Err(format!("Source file not found: {}", source_path));
    }

    let compiler = compiler_path.unwrap_or_else(|| "inform7".to_string());

    let output = Command::new(&compiler)
        .arg(&source_path)
        .output()
        .map_err(|e| format!("Failed to run compiler '{}': {}", compiler, e))?;

    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).to_string())
    } else {
        Err(String::from_utf8_lossy(&output.stderr).to_string())
    }
}

#[tauri::command]
pub fn write_source_file(path: String, source: String) -> Result<(), String> {
    let path = PathBuf::from(path);
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    fs::write(&path, source).map_err(|e| e.to_string())
}
