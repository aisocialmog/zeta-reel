from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from xml.sax.saxutils import escape as E
import re, sys, json
OUT = sys.argv[1]
ss = getSampleStyleSheet()
H1 = ParagraphStyle('h1', parent=ss['Title'], fontSize=20, textColor=colors.HexColor('#4B3FD8'), spaceAfter=6)
H2 = ParagraphStyle('h2', parent=ss['Heading2'], textColor=colors.HexColor('#0E1530'), spaceBefore=10, spaceAfter=4)
H3 = ParagraphStyle('h3', parent=ss['Heading4'], textColor=colors.HexColor('#18B98A'), spaceBefore=8, spaceAfter=2)
B = ParagraphStyle('b', parent=ss['Normal'], fontSize=10.5, leading=14.5)
BOX = ParagraphStyle('box', parent=B, backColor=colors.HexColor('#F4F2FF'), borderPadding=7, borderColor=colors.HexColor('#C9C3FF'), borderWidth=0.6, spaceAfter=10, spaceBefore=9)
EMO = re.compile('[\U0001F000-\U0001FAFF☀-➿⬀-⯿️→←✅₹≠−]')
def clean(t): return re.sub(r' +([)])', r'\1', EMO.sub(lambda m: {'₹': 'Rs ', '≠': '!=', '−': '-', '→': '->'}.get(m.group(), ''), t)).replace('  ', ' ')
TXT, S = [], []
def p(t, st=B): return Paragraph(E(clean(t)).replace('\n', '<br/>'), st)
def block(label, text): TXT.append('\n=== ' + label + ' ===\n' + text); S.append(Paragraph(E(clean(label)), H3)); S.append(p(text, BOX))
def h2(s): TXT.append('\n\n######## ' + s + ' ########'); S.append(Paragraph(E(clean(s)), H2))
D = json.load(open(sys.argv[2]))
S += [Paragraph('Zeta Galaxy - Captions & Metadata - 4 Dec 2026', H1), p(D['intro'])]
for r in D['reels']:
    h2(r['h'])
    for k, v in r['blocks']: block(k, v)
S.append(PageBreak()); h2('Research summary (fallback research, 4 Dec 2026)')
for para in D['research']: S.append(p(para)); TXT.append(para)
SimpleDocTemplate(OUT + '.pdf', pagesize=A4, leftMargin=40, rightMargin=40, topMargin=36, bottomMargin=36, title='Zeta Captions 4 Dec 2026').build(S)
open(OUT + '_copy-paste.txt', 'w').write('\n'.join(TXT).strip() + '\n')
print('ok')
