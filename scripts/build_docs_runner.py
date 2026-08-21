
import os

def write_doc(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text.strip() + '
')
    print('Generated: ' + path)

print('Doc builder ready.')
