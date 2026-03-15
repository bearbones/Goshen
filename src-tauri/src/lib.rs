mod commands;

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .invoke_handler(tauri::generate_handler![
            commands::project::save_project,
            commands::project::load_project,
            commands::compile::invoke_inform7_compiler,
            commands::compile::write_source_file,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Goshen");
}
