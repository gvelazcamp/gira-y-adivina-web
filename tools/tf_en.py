import re,json,unicodedata,os,sys,collections
X='/tmp/claude-0/s/769097791990/scratchpad/wn/'
OUT=sys.argv[1]
def NORM(t):
    t=unicodedata.normalize('NFD',str(t).lower());t=''.join(c for c in t if not unicodedata.combining(c))
    t=re.sub(r"['’´`]","",t);t=re.sub(r'[^a-z0-9а-я ]+',' ',t);return re.sub(r'\s+',' ',t).strip()
D=collections.defaultdict(set)
def add(w,code):
    k=NORM(w)
    if len(k)>=2 and k[0].isalpha() and k[0]<='z' and len(k)<=40:D[k].add(code)
# ---- WordNet
syn={}
for line in open(X+'x/wordnet-db-3.1.14/package/dict/data.noun',encoding='latin-1'):
    if line.startswith('  '):continue
    a=line.split(' | ')[0].split();off,lex=a[0],int(a[1]);n=int(a[3],16);ws=[a[4+2*i] for i in range(n)];i=4+2*n;p=int(a[i]);ptr=[(a[i+1+4*j],a[i+2+4*j]) for j in range(p)]
    syn[off]=(lex,[w.replace('_',' ') for w in ws],ptr)
hypo=collections.defaultdict(list)
for o,(lex,ws,ptr) in syn.items():
    for s,t in ptr:
        if s in('~','~i'):hypo[o].append(t)
def roots(lemmas,lexes):
    return [o for o,(lex,ws,_) in syn.items() if lex in lexes and any(w.lower() in lemmas for w in ws)]
def closure(rs):
    seen=set(rs);st=list(rs)
    while st:
        o=st.pop()
        for h in hypo[o]:
            if h not in seen:seen.add(h);st.append(h)
    return seen
def isinst(o):return any(s=='@i' for s,_ in syn[o][2])
TAX=re.compile(r'\b(genus|family|order|class|phylum|suborder|subfamily|superfamily|subclass|infraorder|superorder|tribe|subgenus)\b',re.I)
for o,(lex,ws,ptr) in syn.items():
    inst=isinst(o)
    for w in ws:
        if lex==5 and not TAX.search(w):add(w,'x')
        if lex==13:add(w,'o')
        if lex==15 and inst:add(w,'l')
        if lex==18 and inst:add(w,'m')
        if not inst and w[:1].islower():add(w,'t')
for o in closure(roots({'edible fruit','vegetable','fruit','berry','edible nut','nut','root vegetable','herb','greens','legume'},{13,20})):
    for w in syn[o][1]:add(w,'f')
for o in closure(roots({'color','colour','chromatic color','achromatic color'},{7})):
    for w in syn[o][1]:add(w,'c')
PROF={'worker','professional','skilled worker','employee','expert','serviceman','military officer','official','leader','creator','performer','entertainer','scientist','athlete','contestant','defender','lawman','investigator','adjudicator','clergyman','practitioner','businessman','businessperson','merchant','agent','artist','writer','communicator','musician','intellectual','educator','academic','tradesman','craftsman','health professional','medical practitioner','engineer','technician','farmer','seller','salesperson','operator','driver','pilot','sailor','soldier','officer','attendant','servant','manager','administrator','worker'}
for o in closure(roots(PROF,{18})):
    if not isinst(o):
        for w in syn[o][1]:add(w,'p')
for w in 'astronaut youtuber influencer streamer gamer programmer developer software engineer web designer designer graphic designer data scientist content creator tiktoker blogger vlogger podcaster dj barista bartender waiter waitress chef cook baker butcher plumber electrician mechanic carpenter painter firefighter fireman police officer policeman policewoman cop detective lawyer attorney judge doctor nurse dentist vet veterinarian pharmacist surgeon paramedic teacher professor tutor coach referee umpire athlete footballer soccer player basketball player singer actor actress dancer musician drummer guitarist pianist rapper model photographer journalist reporter writer author poet editor architect engineer scientist biologist chemist physicist astronomer geologist economist accountant banker cashier clerk secretary receptionist manager ceo entrepreneur farmer fisherman gardener florist janitor cleaner housekeeper nanny babysitter driver taxi driver truck driver bus driver pilot flight attendant sailor captain soldier marine general sergeant spy guard security guard bodyguard lifeguard mailman postman courier miner welder tailor hairdresser barber stylist makeup artist tattoo artist therapist psychologist psychiatrist counselor social worker priest pastor rabbi monk nun missionary librarian translator interpreter tour guide realtor real estate agent salesman saleswoman salesperson broker trader investor auctioneer jeweler locksmith roofer bricklayer mason zookeeper ranger park ranger cowboy rancher shepherd beekeeper butler maid chauffeur magician clown comedian juggler acrobat stuntman director producer animator illustrator cartographer surveyor inspector auditor consultant analyst programmer coder hacker tester technician nutritionist dietitian optician optometrist chiropractor physiotherapist midwife caregiver mayor governor senator president politician diplomat ambassador astronaut explorer'.split():pass
for w in ['astronaut','youtuber','influencer','streamer','gamer','programmer','developer','software engineer','web designer','designer','graphic designer','data scientist','content creator','tiktoker','blogger','vlogger','podcaster','dj','barista','bartender','waiter','waitress','police officer','policewoman','cop','flight attendant','security guard','lifeguard','mailman','postman','courier','hairdresser','stylist','makeup artist','tattoo artist','social worker','tour guide','realtor','real estate agent','salesman','saleswoman','zookeeper','park ranger','stuntman','animator','illustrator','coder','hacker','tester','nutritionist','dietitian','physiotherapist','caregiver','taxi driver','truck driver','bus driver','babysitter','nanny','ceo','entrepreneur','footballer','soccer player','basketball player','rapper','vet','veterinarian','paramedic','cashier','receptionist','janitor','cleaner','housekeeper','fisherman','gardener','florist','mayor','governor','senator','president','politician']:add(w,'p')
for w in ['taco','burrito','nachos','sushi','ramen','hot dog','french fries','fries','mac and cheese','cheeseburger','donut','doughnut','cupcake','brownie','cookie','muffin','bagel','waffle','pancakes','lasagna','ravioli','quesadilla','enchilada','fajita','guacamole','hummus','falafel','kebab','dumpling','noodles','fried chicken','chicken nuggets','nuggets','meatloaf','meatballs','popcorn','pretzel','cheesecake','apple pie','ice cream','milkshake','smoothie','omelette','omelet','scrambled eggs','toast','sandwich','burger','steak','barbecue','bbq','salad','soup','stew','chili','curry','pad thai','fried rice','spring roll','pho','poke','paella','risotto','gnocchi','tiramisu','churros','empanada','tamale','gumbo','jambalaya','clam chowder','lobster roll','corn dog','grilled cheese','pot roast','biscuits','cornbread','coleslaw','nacho','tortilla','wrap','sub','hoagie','pizza']:add(w,'o')
for w in ['unicorn','dragon','phoenix','griffin','pegasus','yeti','bigfoot','mermaid','kraken']:add(w,'x')
# plurales irregulares (mice, children…)
IRR='mice mouse|geese goose|children child|teeth tooth|feet foot|men man|women woman|people person|oxen ox|knives knife|wolves wolf|leaves leaf|loaves loaf|calves calf|halves half|shelves shelf|wives wife|lives life|thieves thief|scarves scarf|dice die|lice louse|cacti cactus|fungi fungus|octopi octopus|sheep sheep|deer deer|fish fish|moose moose|salmon salmon|shrimp shrimp|firemen fireman|policemen policeman|fishermen fisherman|businessmen businessman'
for line in IRR.split('|'):
    a=line.split()
    if len(a)==2:
        b=NORM(a[1].replace('_',' '))
        if b in D:
            for c in list(D[b]):add(a[0].replace('_',' '),c)
# ---- Nombres y apellidos
for w in json.load(open(X+'x/us-ssa-babynames-2017.0.0/package/names.json')):add(w,'n')
for f in ('stdlib-datasets-female-first-names-en-0.2.3','stdlib-datasets-male-first-names-en-0.2.3'):
    for w in open(X+'x/'+f+'/package/data/names.txt'):add(w,'n')
import subprocess
zx=json.loads(subprocess.check_output(['node','-e',"const f=require('"+X+"x/zxcvbn-4.4.2/package/lib/frequency_lists.js');console.log(JSON.stringify({n:f.male_names.concat(f.female_names),a:f.surnames}))"]))
for w in zx['n']:add(w,'n')
for w in zx['a']:add(w,'a')
SUR=set(NORM(w) for w in zx['a'])
for w in open(X+'x/humannames-1.0.5/package/list.txt',encoding='utf-8'):
    w=w.strip();k=NORM(w)
    if len(k)>=3 and (k in SUR or 't' not in D.get(k,())):add(w,'a')
# ---- Lugares
for line in open(X+'cities.txt',encoding='utf-8'):
    nm,alt,pop,cc=line.rstrip('\n').split('\t')
    for w in (nm,alt):
        if w:add(w,'l');k=NORM(w)
        if w and k.endswith(' city'):add(k[:-5],'l')
# ---- Colores
import csv
BASE=set('red blue green yellow orange purple pink brown black white grey gray violet indigo cyan magenta turquoise teal navy beige maroon lilac lavender'.split())
for r in csv.DictReader(open(X+'x/color-name-list-14.89.1/package/src/colornames.csv',encoding='utf-8')):
    k=NORM(r['name']).split()
    if len(k)>1 and len(k)<=3 and any(x in BASE for x in k):add(r['name'],'c')
for w in 'teal coral mint gold golden silver peach cream ivory khaki olive salmon lilac lavender plum ruby emerald sapphire amber bronze copper charcoal burgundy mustard rust sand tan wine cherry lemon lime navy aqua aquamarine cyan indigo violet magenta fuchsia scarlet crimson maroon beige chocolate caramel champagne jade pearl rose mauve ochre sepia taupe periwinkle cerulean azure cobalt chartreuse vermilion carmine cinnamon honey mahogany ebony snow ash slate steel smoke apricot tangerine raspberry strawberry blush bubblegum neon pastel sky blue baby blue royal blue hot pink'.split():add(w,'c')
for w in ['sky blue','baby blue','royal blue','hot pink','navy blue','light blue','dark blue','dark green','light green','lime green','forest green','olive green','sea green','neon green','bright red','dark red','blood red','off white','jet black','pitch black']:add(w,'c')
os.makedirs(OUT,exist_ok=True)
por=collections.defaultdict(list)
for k,c in D.items():por[k[0]].append(k+'|'+''.join(sorted(c)))
tot=0
for l in 'abcdefghijklmnopqrstuvwxyz':
    s='\n'.join(sorted(por[l]));open(f'{OUT}/en-tf-{l}.txt','w').write(s);tot+=len(s)
cnt=collections.Counter(c for v in D.values() for c in v)
print(len(D),'palabras',tot//1024,'KB',dict(cnt))
