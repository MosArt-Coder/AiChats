# Helper script to generate a test PDF

# This is a dummy python script to CREATE a PDF for testing the ingestor
from fpdf import FPDF
import os

pdf = FPDF()
pdf.add_page()
pdf.set_font("Arial", size=12)

content = """User: Ciao, come stai?

ChatGPT: Ciao! Sono un'intelligenza artificiale, quindi non ho sentimenti, ma sono qui per aiutarti. Tu come stai?

User: Sto cercando di testare il mio script di importazione PDF.

ChatGPT: Ottimo! Sembra un test interessante. Se hai bisogno di generare del testo di esempio, sono a disposizione.

User: Grazie. Generami una lista di 3 ingredienti per una torta.

ChatGPT: Certamente:
1. Farina
2. Zucchero
3. Uova
"""

pdf.multi_cell(0, 10, content)

os.makedirs('scripts', exist_ok=True)
pdf.output("scripts/test_chat.pdf")
print("PDF Creato: scripts/test_chat.pdf")
