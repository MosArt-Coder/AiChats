import re
import json
import uuid
import sys
import os
from datetime import datetime
try:
    from pypdf import PdfReader
except ImportError:
    print("Error: pypdf not installed. Run 'pip install pypdf'")
    sys.exit(1)

# Default paths
INPUT_FILE = 'scripts/chat.pdf' # Default input
OUTPUT_FILE = 'src/data/generated_chats.json'

def extract_text_from_pdf(pdf_path):
    reader = PdfReader(pdf_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text

def parse_text(text):
    # Cleaning
    # Remove header/footer noise if common patterns found (naive approach)
    # text = re.sub(r'Page \d+ of \d+', '', text) 

    # Split into messages
    # Regex to capture "User" or "ChatGPT" (or other names) followed by newline or colon
    # We assume standard OpenAI export format often has "User" and "ChatGPT" blocks.
    # Improved regex to be more robust
    
    # This splits by the speaker labels, capturing them.
    # Pattern looks for "User" or "ChatGPT" at the start of a line, possibly with date stamps if present in some formats,
    # but usually OpenAI PDF export is simple.
    
    pattern = re.compile(r'(^User|^ChatGPT|^Assistant)', re.MULTILINE)
    
    parts = pattern.split(text)
    
    messages = []
    
    # parts[0] is preamble.
    # parts[1] is role, parts[2] is content, parts[3] is role...
    
    for i in range(1, len(parts), 2):
        role_str = parts[i].strip()
        content = parts[i+1].strip()
        
        # Clean content from simple artifacts
        
        role = 'user' if 'User' in role_str else 'assistant'
        
        if content:
            messages.append({
                'id': str(uuid.uuid4())[:8],
                'role': role,
                'content': content,
                'model': 'GPT-4' if role == 'assistant' else None
            })
            
    return messages

def main():
    input_path = INPUT_FILE
    if len(sys.argv) > 1:
        input_path = sys.argv[1]

    if not os.path.exists(input_path):
        print(f"Usage: python scripts/pdf_ingest.py [path_to_pdf]")
        print(f"Error: {input_path} not found.")
        # Create a dummy file for testing if it doesn't exist? No, better to warn.
        return

    print(f"Processing {input_path}...")
    
    try:
        raw_text = extract_text_from_pdf(input_path)
    except Exception as e:
        print(f"Failed to read PDF: {e}")
        return

    messages = parse_text(raw_text)
    
    if not messages:
        print("No messages found. Check the PDF format.")
        # Fallback for debugging: dump raw text
        # print("Raw Text Sample:", raw_text[:500])
        return

    # Create Conversation Object
    conversation_id = str(uuid.uuid4())[:8]
    
    title = "Imported Conversation"
    if messages and messages[0]['role'] == 'user':
        # Take first line of first message
        first_line = messages[0]['content'].split('\n')[0]
        title = first_line[:40] + "..." if len(first_line) > 40 else first_line

    chat_object = {
        'id': conversation_id,
        'title': title,
        'date': datetime.now().strftime('%Y-%m-%d'),
        'time': datetime.now().strftime('%H:%M'),
        'preview': messages[0]['content'][:100] + "..." if messages else "",
        'model': 'GPT-4',
        'provider': 'OpenAI',
        'fullText': raw_text,
        'tags': ['Imported', 'PDF'],
        'suggestedProject': 'Uncategorized',
        'messages': messages,
        'status': 'inbox'
    }

    # Wrap in the structure the frontend can easily import
    # If we want to support importing MULTIPLE chats in one file, we'd make this a list.
    # For now, let's output a single chat object or a list of them.
    # The frontend "loadInitialData" takes { inbox: [...] }.
    # But if the user uploads a file, it might be easier if it's just the CHAT object or a list of CHATS.
    # Let's verify what the frontend will expect.
    # I'll standardise on: A JSON which contains A LIST of chats.
    
    output_data = [chat_object] 

    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)
    
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(output_data, f, indent=2, ensure_ascii=False)
    
    print(f"Successfully processed. Found {len(messages)} messages.")
    print(f"Output written to {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
