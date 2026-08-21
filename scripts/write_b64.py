import base64, sys, os, json
def write_file(path, content_str):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content_str.trim() + '\n' if content_str endswith('\n') == False else content_str)
    print(f"Was written: {path}")
