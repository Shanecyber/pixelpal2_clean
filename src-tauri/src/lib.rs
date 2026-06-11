#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{WebviewUrl, WebviewWindowBuilder};

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

pub fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet])
        .setup(|app| {
            // REMOVE the default window by NOT letting Tauri auto-create it.
            // Instead, we create our own custom window here:

            WebviewWindowBuilder::new(
                app,
                "main",
                WebviewUrl::App("pet.html".into()) 
            )
            .title("PixelPal")
            .transparent(true)
            .decorations(false)
            .always_on_top(true)
            .build()?;

            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building tauri application")
        .run(|_app_handle, _event| {});
}


