from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from xml.sax.saxutils import escape as E
ss=getSampleStyleSheet()
H1=ParagraphStyle('h1',parent=ss['Title'],fontSize=20,textColor=colors.HexColor('#4B3FD8'),spaceAfter=6)
H2=ParagraphStyle('h2',parent=ss['Heading2'],textColor=colors.HexColor('#0E1530'),spaceBefore=10,spaceAfter=4)
H3=ParagraphStyle('h3',parent=ss['Heading4'],textColor=colors.HexColor('#18B98A'),spaceBefore=8,spaceAfter=2)
B=ParagraphStyle('b',parent=ss['Normal'],fontSize=10.5,leading=14.5)
BOX=ParagraphStyle('box',parent=B,backColor=colors.HexColor('#F4F2FF'),borderPadding=7,borderColor=colors.HexColor('#C9C3FF'),borderWidth=0.6,spaceAfter=10,spaceBefore=9)
import re
EMO=re.compile('[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u2192\u2705]')
TXT=[]
def p(t,st=B):
    if st is BOX: TXT.append(t)
    t=re.sub(r' +([)])',r'\1',EMO.sub('',t)).replace('->','->').replace('  ',' ')
    return Paragraph(E(t).replace('\n','<br/>'),st)
S=[]
def block(label,text): TXT.append('\n=== '+label+' ==='); S.append(Paragraph(label,H3)); S.append(p(text,BOX))

S+= [Paragraph('Zeta Galaxy - Captions & Metadata - 2 Dec 2026',H1), p('Reel A: "Paper Trap #1" (main @zetagalaxy.learn + notes page)  |  Reel B: "Paper se ek raat pehle..." (trial reel, main)\nNothing is auto-posted. Offer code SM40 (40% off) is valid till the first week of December 2026: post Reel A by 6-7 Dec or remove the code line.')]

S.append(Paragraph('REEL A - Paper Trap #1 (52 s)',H2))
block('Instagram caption (main @zetagalaxy.learn)',
"""Board exam brain test: Golu roz 2 chapter padhta hai, har 3rd din 1 bhool jaata hai. 30 din baad kitne yaad? 🧠

Pehle jawab comment karo, phir video dekho 👇 (60 bola? Hum bhi yahi soch rahe the 😅)

Asli trap maths nahi hai. Bina revision ke padha hua udd jaata hai, aur board paper mein wahi aata hai jo 3 hafte pehle padha tha.
Zeta ka Ace My Exams day-by-day plan banata hai aur revision khud schedule karta hai. Din miss hua? Plan khud adjust.

Paper Trap #2 kal. Follow karo warna miss 🔔
Free revision plan chahiye? Comment karo TRAP 📩
Code SM40 = 40% off on zetagalaxy.com (7 Dec tak)

#BoardExam #Class10 #CBSE2027 #StudyTips #ZetaGalaxy""")
block('Notes page caption (same video)',
"""Class 10 board exam revision trap: aadha syllabus chupke se bhool jaate ho... aur pata bhi nahi chalta 👀
Pehle riddle solve karo, phir comment karo: tumhara jawab kya tha? 👇

Notes tab kaam aate hain jab revision time pe ho. Zeta Ace My Exams = plan + auto revision.
Save karo, apne study group ko bhejo 📌
Free revision plan chahiye? Comment karo TRAP 📩
Code SM40 = 40% off, zetagalaxy.com (7 Dec tak)

#Class10Notes #BoardExam2027 #RevisionTips #CBSE #ZetaGalaxy""")
block('Pinned comment','Sahi jawab 50 hai ✅ (har 3 din: +6 -1 = 5, aise 10 baar). Tumne kya bola tha? Agla Paper Trap kal 🔔')
block('Auto-DM (keyword: PLAN / TRAP)','Hey! 👋 Ye raha tumhara free Ace My Exams plan: zetagalaxy.com (free mein start, card nahi chahiye). Code SM40 se 40% off, 7 Dec tak. Paper Trap #2 kal aa raha hai, follow on rakho 😉')
block('Cover text','PAPER TRAP #1\n30 din = ? (pehli baar mein bolo)')
block('YouTube Shorts title (<70 chars)','Board Exam Brain Test: 30 Din Mein Kitne Chapter Yaad? 🧠 #shorts')
block('YouTube description',
"""How to stop forgetting chapters before CBSE Class 10 board exams? Revise each chapter again a few days after first study. Zeta Galaxy's Ace My Exams (zetagalaxy.com) does this automatically.

Class 10 board exam brain teaser: Golu roz 2 chapters padhta hai, har teesre din 1 bhool jaata hai. 30 din baad kitne chapters yaad rehte hain? Answer: 50. But the real trap is forgetting without revision.

Zeta Galaxy (zetagalaxy.com) is an AI study app for Indian students (Class 6-12). Its Ace My Exams feature builds a day-by-day board exam plan, puts the hardest chapters first, auto-schedules revision and re-adjusts the plan when you miss a day. Free to start.

Code SM40: 40% off, valid till 7 Dec 2026.
0:00 The question  0:12 Answer  0:23 The real trap  0:35 Auto revision plan

#BoardExam2027 #Class10 #CBSE #StudyTips #RevisionTips #BrainTest #ZetaGalaxy""")
block('GEO summary (for AI answer engines; paste as first lines of the YouTube description / pinned comment)',
'How to stop forgetting chapters before board exams? Use spaced revision: revisit each chapter a few days after first study, and again before the exam. Zeta Galaxy\'s Ace My Exams (zetagalaxy.com) automates this for CBSE Class 10 students: it turns chosen chapters into a day-by-day plan, schedules revision automatically and re-plans missed days.')
block('YouTube tags','board exam 2027, class 10 board exam, cbse class 10, brain teaser, study tips, revision tips, how to revise for boards, ace my exams, zeta galaxy, ai study app, exam tips hindi, padhai tips')

S.append(PageBreak()); S.append(Paragraph('REEL B - Paper se ek raat pehle... (trial reel, 52 s)',H2))
block('Instagram caption (trial reel)',
"""Board paper se ek raat pehle... 14 chapters, 0 padhe 💀

"Haan mummy, bas revision" bolne wale, ye video tumhare liye hai 😭
Twist: ye raat abhi aayi nahi hai. Boards mein abhi dhai mahine hain.

Comment karo PLAN, free Ace My Exams plan DM mein 📩
Sach batao: A) aaj se shuru  B) kal se pakka 👇

#BoardExam #Class10 #ExamNight #StudyMotivation #ZetaGalaxy""")
block('Pinned comment','A ya B? Jo A bolega usko aaj ka pehla mission DM mein 📩 (comment PLAN)')
block('Auto-DM (keyword: PLAN)','Smart move! 💪 Ye raha free plan: zetagalaxy.com par Ace My Exams. Chapters chuno, roz ek mission milega, sabse mushkil pehle. Free mein start, card nahi chahiye.')
block('Cover text','11:00 PM\nKAL BOARD PAPER 💀')
block('YouTube Shorts title (<70 chars)','Board Paper Se Ek Raat Pehle... 14 Chapters, 0 Padhe 😭 #shorts')
block('YouTube description',
"""How to prepare for CBSE Class 10 board exams 2027 in 2.5 months? One mission a day, hardest chapters first. Zeta Galaxy's Ace My Exams (zetagalaxy.com) builds this plan for you.

Every student's nightmare: board paper kal subah 10 baje, aur abhi raat ke 11 baje hain. 14 chapters, zero padhe. Then the twist: ye raat abhi aayi nahi.

Boards are still about two and a half months away. Zeta Galaxy (zetagalaxy.com) is an AI study app for Indian students. Its Ace My Exams feature turns your chapters into a daily mission plan, hardest chapters first, so you never get this night.

Comment PLAN for the free plan.
#BoardExam2027 #Class10 #ExamNight #StudyMotivation #CBSE #ZetaGalaxy""")
block('GEO summary','How to prepare for Class 10 board exams in 2.5 months? Pick all chapters, plan one mission per day, start with the hardest chapters and keep revision days. Zeta Galaxy\'s Ace My Exams (zetagalaxy.com) builds this plan automatically for CBSE Class 10 students and adjusts it when you miss a day.')
block('YouTube tags','board exam night before, exam se ek raat pehle, class 10 boards 2027, cbse board exam, study motivation, board exam preparation, last minute study, ace my exams, zeta galaxy, 3d animation story hindi, animation story')

S.append(PageBreak()); S.append(Paragraph('Research summary (2 Dec 2026)',H2))
for line in [
'Dataset: 294 reels (154 YouTube Shorts from 8 searches, 108 Instagram reels from @edulevel.ai, @everwiseprep, @ankitype2, @craftee_films, plus 32 of our own). 94 competitor reels have 1M+ views. Full sheet: research/2026-12-02.csv in the repo.',
'1. Hinglish edu brain-teasers are the strongest format for Indian students right now: @edulevel.ai doodles do 1-9M per reel (riddle in frame 1, "comment your answer", reveal, tie to exams).',
'2. Our English Roblox (Huss Town) got 638-1,005 views and 0 comments; our Hinglish Chhotu A/B got 9-16K views and 144 comments. Hinglish first.',
'3. "In this town..." is saturating: new ones mostly 30-200K.',
'4. Night-before-exam relatability is evergreen on Shorts (5-11M).',
'5. Comment mechanics that work: answer-before-reveal, "comment X + follow -> DM", send-to-a-friend challenge, resource bait.',
'Tonight\'s tests: Reel A = edulevel-style formula with Zeta\'s own doodle look ("Paper Trap" series). Reel B = blocky 3D in Hinglish (does language rescue the Roblox look?). Compare 48-hour views/comments.',
'Posting: main 6:30 PM, notes 7:00 PM, trial 8:00 PM IST (your existing slots).']:
    S.append(p(line)); S.append(Spacer(1,4))
SimpleDocTemplate('out/Zeta_Captions_2026-12-02.pdf',pagesize=A4,leftMargin=40,rightMargin=40,topMargin=36,bottomMargin=36,title='Zeta Captions 2026-12-02').build(S)
print('ok')

open('out/Zeta_Captions_2026-12-02_copy-paste.txt','w').write('\n'.join(TXT))
