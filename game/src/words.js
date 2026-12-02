// words.js — the word list and word checks for Wordlanes.
// One job: know which strings count as words, and find a playable word
// from the letters currently on the board (used by Hint).
// ~700 common English words, 3 to 8 letters. No word comes from any
// other game: this list was written for Wordlanes.

const WORD_TEXT = `
act add age ago aid aim air ale all amp and ant ape apt arc arm art ash ask ate awe
bad bag bar bat bay bed bee beg bet bib big bit bow box boy bus but buy cab can cap car
cat cod cog cot cow coy cry cup cut dab dad dam day den dew did die dig dim dip dog dot
dry dug ear eat eel egg ego elk elm end era eve eye fan far fat fed fee few fig fin fir
fit fix flu fly fog for fox fun gap gas gem get gig gin got gum gun gut guy ham has hat
hay hen her hey hid him hip his hit hog hop hot how hub hug hum hut ice ill ink inn ion
jam jar jaw jet job joy jug jut keg ken key kid kin kit lab lad lag lap law lay leg let
lid lie lip lit log lot low mad man map mat may men met mix mom mop mud mug nap net new
nil nod nor not now nut oak odd off oil old one opt orb ore our out owl own pad pal pan
pat paw pay pea pen per pet pie pig pin pit ply pod pop pot pry pub pun pup put rag ram
ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut sad sag
sap sat saw say sea see set sew she shy sip sir sit six ski sky sly sob sod son sow soy
spa spy sty sub sue sum sun tab tag tan tap tar tea ten the tie tin tip toe ton top tow
toy try tub tug two use van vat vet via vow war was wax way web wet who why win wit woe
won yak yam yap yaw yen yes yet you zip zoo
able acid acre aged aide airy aloe also alto amid ammo anew apex arch area aria army atom
aunt auto away axis baby back bail bait bake bald bale ball band bang bank bare bark barn
base bash bath beam bean bear beat beef been beer bell belt bend bent best beta bias bile
bill bind bird bite bits blew blob blow blue blur boar boat body boil bold bolt bomb bond
bone book boom boon boot bore born boss both bout bowl bulk bull bump burn bury bush bust
busy butt buzz cable cage cake call calm came camp cane cape card care carp cart case cash
cast cats cave cell cent chap char chat chef chew chin chip chop cite city clad clam clan
clap claw clay clip club clue coal coat code coil coin cold colt comb come cone cook cool
cope copy cord core cork corn cost cozy crab crew crib crop crow cube cue cult cups curb
cure curl cute cuts daddy daily dairy damp dance dare dark dart dash data date dawn daze
dead deal dear debt deck deed deem deep deer Dell demo dent deny desk dial dice died diet
dime dine ding dirt dish dive dock does dogs doll dome done door dose dots dove down doze
drag draw drew drip drop drum dual duck dude dues dull dump dune dusk dust duty each earl
earn ease east easy eats echo edge edit eels eggy eight eke else emit ends epic era ergo
even ever evil exam exit eyes face fact fade fail fair fake fall fame far fast fate fear
feat feed feel feet fell felt fern feud file fill film find fine fins fire firm fish fist
fits fizz flag flap flat flaw flea flee flex flip flow foam foil fold folk fond font food
fool foot ford fore fork form fort foul four fowl free frog from fuel full fund funk fury
gala gale game gape gaps gasp gate gave gaze gear gems gene gent germ gift gild gill gilt
gird girl give glad glam glee glen glow glue goal goat goes gold golf gone gong good gore
gown grab gram gray grid grim grin grip grit grow grub gulf gull gulp gums guns guru gush
gust guts guys hail hair half hall halo halt hand hang hard harm harp hart hash haste hats
haul have hawk haze head heal heap hear heat heel held hell helm help herb herd hero hers
hide high hike hill hint hire hiss hits hive hoax hold hole holy home hone honk hood hoof
hook hoop hope horn hose host hour huge hull hump hung hunt hurl hurt hush hut hype icon
idea idle inch into iron isle itch item jars jazz jeans jeep jell jerk jest jets jewel jobs
join joke jolt jots jowl joys jump junk jury just keen keep kept kept keys kick kids kill
kind king kiss kite kits knee knew knit knot know kudos lace lack lady lake lamb lamp land
lane lang laps lard lark lash last late laugh laws lawn lays lazy lead leaf leak lean leap
learn lease leash least left legs lend lens lent less liar libs lick lids lies life lift
like limb lime line link lion lips list lite live load loaf loan lock loft loge lone long
look loom loop loot lord lore lose loss lost lots loud love luck lull lump lung lure lush
made mage maid mail main make male mall malt mama mane many maps mare mark mars mart mash
mask mass mast mate math maze mead meal mean meat meek meet mega melt memo mend menu meow
mere mesa mesh mess meta mew mice mics mids mild mile milk mill mime mind mine mint mint
mire miss mist mite mitt mix mob mode mods mold mole molt mom mona monk mono mood moon
moor mope more morn moss most moth move much mugs mule mull mum mummy munch munch muse
mush music must mute mutt myth naan nail nails name naps narc navy near neat neck need
neon nerd nest nets nets news next nice nick nigh night nine nips noble nod node none noon
noon nor norm nose note noun nous nova nude null numb nuns nurse nut nuts oak oaks oar
oars oath oats obey odds odor of off oh oil oily old ole omit once one one ones only onto
onus onyx opal open opt opts oral orb ores org ours out outer oven over owe owl owls own
owns pace pack pact pad pads page paid pail pain paint pair pale pall palm pan pane pang
pans pant papa par park part pass past pat path pats pay pays pea peak pear peas peat peck
peel peer peg pen pens pep per pet pets pew pick pie pies pig pin pine pink pins pint pipe
pit pit pitch pity pivot pix place plaid plain plan plane plant plate play plea plead pleas
plot plow ploy plug plum plus pod pods poem poet point poke pole poll pond pool poor pope
pops pore pork port pose posh post pot pots pour pout pram pray prep press prey price
pride prime print prior prism privy prize pro probe prod prof prop prose proud prove prowl
pry pub pubs puff pull pulp pulse pump pun punch punk puns punt pup pure purr push put
puts quack quad quail qualm quart quay queen query quest queue quick quiet quilt quit quiz
quota quote rabbi race rack rage raid rail rain raise rake rally ram ramp ran rand rang
rank rant rap rape rare rash rat rate rats raw ray rays raze read real realm reap rear
reason rebel recap recut red redo reed reel refer reform refit regal reign rein relish
remit remote renal rend rent rep repay reply rerun reset resin rest retch retest retie
reuse revel revue rhino rhyme rib ribs rice rich ride ridge rifle right rigid rigor rim
ring riot rip ripe rise risk rite rival river road roam roar roast robe robin robot rock
rode role roll roof room root rope rose rosy rot rota rote rough round route row rows
royal rub rude rue rug ruin rule rump run runs runt rural rush rust rut ruts
safe saga sage said sail sale salt same sand sane sang sank sap sat save saw say scale
scam scan scar scene scent school scoff scope score scorn scout scrap screw scrub scum
seal seam sear seas seat sect seed seek seem seen seep seer self sell send sent sept
serge serve set sets seven sever sew sewn sex shade shaft shake shall shame shape share
shark sharp shave shawl shear shed sheep sheet shelf shell shift shine ship shirt shock
shoe shoot shop shore short shot shout show shun shut shy sick side sigh sign silk sill
silly since sing sink sip sir site sits six size skate ski skid skill skin skip skirt sky
slam slap slate slave sled sleek sleep sleet slept slice slick slid slim slip slit slot
slow slug slum slur smug snag snap snip snob snow snub snug soak soap soar sob sock
soda sofa soft soil sold sole solo some son song sons soon sore sort soul soup sour
south space spade span spar spat speak spear spec speed spell spend spent spice spill
spin spine spit spite split spoil spoke spoon sport spot spout spray sprig spur squad
stack staff stage stain stair stake stale stall stamp stand star stare start state stay
steak steal steam steel steep steer stem step stern stew stick stiff still sting stir
stock stole stone stool stop store storm story stove strap straw stray stream street
stress stretch strict stride strike string strip stroke stroll strong strut stuck stud
study stuff style sub subdue such suck sue suit sum sun sung sunk sunny super supper
sure surf surge surge surly survey swab swam swan swap swarm swat sway swear sweat
sweep sweet swell swept swift swim swine swing swipe swirl swiss switch swoop sword
swore sworn swung table tabs tack tact tail take tale talk tall tame tan tank tap tape
taps target task taste tat tea teach teal team tear teas tease tech tell temp ten tend
tens tent term test text than thank that thaw the their them then there these they thin
thing think third this thorn those though thought thread three threw throw thumb thud
thump tick tide tie tier ties tiger tight tile till time tin tine tint tiny tip tips tire
tissue title to toast today toe toes toil told toll tomb tome ton tone tones tons tool
tooth top tops torch torn toss total touch tough tour tow towel tower town toy toys trace
track trade trail train trait trap trash tray tread treat tree trek trend trial tribe trick
tried trim trio trip troop tropic trot trout true trunk trust truth try tube tuck tug
tulip tune turf turn twig twin twine twist two type ugly ultimate umpire unable uncle
under unit unite units unity until unto upon upper upset urban urge urn us use used
user uses usual utter vacant vague vain vale valid valley value van vans vapor vary vast
vault veal veil vein velvet vent venue verb verse very vet veto via vice victim video
view vigil villa vine vinyl viol violin viper viral virtual virus visa visit visual vital
vivid vocal voice void volt vote vow voyage wage waist wait wake walk wall waltz wand
want war warm warn warp was wash waste watch water wave wax way weak wealth wear weary
web wed week weep weigh weird welcome well west wet whale what wheat wheel when where
which while whip whirl whisk white who whole whom whose why wide widow width wife wild
will win wind wine wing wink winner winter wipe wire wise wish with within without
witness wolf woman wonder wood wool word work world worm worn worry worse worst worth
would wound wrap wreck wrist write wrong wrote yard yarn year yeast yell yellow yes yet
yield yoga yolk you young your youth zone zoom
amber anchor anger angle angry animal answer antique anxiety apart apple apply apron
arcade arena argue arise armor around arrange arrive arrow artist ashore aside asleep
aspect assert assess asset assign assist assume assure athlete atlas attach attack
attempt attend attic attract august aunt author autumn avenue average avoid awake award
aware awful awkward axis bacon badge bagel bake balance ball band bank barber bare bark
barrel barrier base basic basket bath battle bay beach beam bean bear beard beast beat
beauty become bed beef before beggar begin behave behind being belief bell belong below
belt bench bend benefit bent berry beside best bet better beyond bible bid bill bin bind
bird birth bit bite bitter black blade blame blank blast blaze blend bless blind block blood
bloom blow blue blur board boat body boil bold bolt bomb bond bone book boost boot border
bore born borrow boss both bother bottle bottom bound bowl box brain branch brave bread
break breath breeze brick bridge brief bright bring broad broke bronze brook broom brother
brown brush bubble bucket budget buffer bug build bulb bulk bullet bunch bundle burden burn
burst bury bus bush business busy butter button buy buyer buzz cabin cable cage cake
calculate calendar call calm camera camp can canal cancel cancer candle candy canvas cap
capable capital captain capture car carbon card care career careful carpet carry cart case
cash cast cat catch cattle cause cease ceiling celebrate cell cent central century certain
chain chair chalk chance change chaos chapter charge charity chart chase cheap check cheese
chef chest chicken chief child chill chip choice choose chop church circle cite citizen
city civil claim class clean clear clerk clever click client cliff climb clock close cloth
cloud club coach coast code coffee coin cold collapse collar collect college color column
comb come comfort command comment common company compare compass compete complain complete
complex compose compound concern concert conclude condition conduct confess confidence
confirm conflict confuse congress connect consider consist constant consult contact contain
content contest context contract control convert cook cool copy core corn corner correct
cost cotton couch cough could count county couple courage course court cousin cover crack
craft crash crazy cream create credit creek crew crime crisis crisp critic crop cross crowd
cruel cruise crush cry crystal culture cup cure curious current curtain curve custom cut
cycle dad daily damage damp dance danger dare dark data date daughter dawn day dead deal
dear death debate debt decade decide deck declare decline deep deer defeat defend define
degree delay delete delight deliver demand demo deny depart depend deposit depth deputy
derive describe desert design desire desk detail detect develop device devote diagram dial
dialog diamond diary die diet differ difficult dig digital dim dinner direct dirt dirty
discover discuss disease dish dismiss display distance distinct ditch dive divide doctor
dog doll domain done door dose dot double doubt down dozen draft drag drain drama draw
dream dress drift drill drink drive drop drum duck due dull dump during dust duty each
eager eagle ear early earn earth east easy eat echo edge edit educate effort egg eight
either elbow elder elect elegant element elephant elite else email embark emerge emotion
employ empty enable end enemy energy engage engine enjoy enough ensure enter entire entry
equal equip error escape essay essential establish estate estimate ethics even event every
evidence evil exact exam examine example exceed except exchange excite excuse exercise
exhaust exhibit exist exit expand expect expense expert explain explode export expose
express extend extra eye face fact factor fail fair faith fall false family famous fan
fancy far farm fashion fast fate father fault favor fear feather feature fee feed feel
fellow fence fetch few field fierce fifteen fifth fifty fight figure file fill film final
finance find fine finger finish fire firm first fish fit fix flag flame flash flat flavor
flee fleet flesh flex flight flip float flood floor flour flow fluent fly focus fog foil
fold folk follow food fool foot for force forecast forest forget fork form former forth
fortune forward found four frame free freeze fresh friend frog from front frost fruit fuel
full fun fund funny fur future gain galaxy gallery game gap garden garlic garment gas gate
gather gave gaze gear gem gender general genius gentle genuine gesture ghost giant gift
girl give glad glance glass gleam glide glimpse globe gloom glory glove glow glue goal
goat god gold golf gone good goose gore gossip got govern grab grace grade grain grand
grant grape graph grasp grass grateful grave gray great green greet grey grid grief grin
grind grip grit grocery ground group grow growth guarantee guard guess guest guide guilt
guitar gun guy habit hair half hall hand handle hang happen happy hard harm harvest hat
hate have hawk hazard head heal health hear heart heat heavy hedge height held hell hello
helmet help hence her herd here hero hers hey hidden hide high highway hill hint hip hire
history hit hobby hold hole holiday hollow holy home honest honey honor hope horizon horn
horse host hotel hot hour house however huge human humble humor hundred hunt hurry hurt
husband hush ice icon idea ideal idle if ignore ill image imagine impact import impose
in inch income indeed index indicate indoor industry infant inform injury inner input
insect inside insight insist inspire install instance instead instrument insure intact
intend intense intent interact interest internal international interpret interrupt
interview into introduce invent invest invite involve iron island issue it item its itself
jacket jam jar jaw jazz jeans jet jewel job join joint joke journal journey joy judge
juice jump jungle junior jury just justice keen keep kept key kick kid kill kind king
kiss kit kitchen knee knew knife knock know lab label labor lack ladder lady lake lamp
land lane language lap large largely laser last late laugh launch law lawn layer lazy
lead leaf league lean learn least leather leave lecture left leg legal legend lemon lend
length lens less lesson let level liar liberty library license lid life lift light like
likely limb limit line link lion lip liquid list listen little live load loan local lock
log logic lonely long look loose lord lose loss lost lot loud love low luck luggage lump
lunch lung luxury machine mad magic mail main major make male mall man manage manner
many map march margin mark market marriage marry mask mass master match mate matter may
maybe mayor meal mean measure meat media meet member memory men mend mental mention menu
mere merit mess metal meter method middle might mild mile milk mill mind mine minor mint
minute mirror miss mission mistake mix mode model modern modest moment money monitor month
mood moon moral more morning most mother motion motor mount mouse mouth move movie much
mud mug multiple muscle museum music must mutual my myself mystery nail name narrow
nation native natural nature near neat neck need needle neighbor neither nerve nest net
never new news next nice night nine no noble nod noise none noon nor normal north nose
not note nothing notice notion novel now nuclear number nurse nut oak oar oath object
oblige observe obtain obvious occasion occupy occur ocean odd off offer officer often oil
old on once one only onto open opera opinion oppose option or oral orange order organ
origin other ought our out outer output outside oven over owe own owner pace pack page
pain paint pair palace pale pan panel panic paper parade parcel parent park part party pass
past path patience pattern pause pay peace peach peak peanut pearl peasant pen pencil people
pepper per perfect perform perhaps period permanent permit person pet phase phone photo
phrase pick picture piece pig pile pilot pin pink pipe pitch pity place plain plan plane
planet plant plate play pleasant please plenty plot plug plus pocket poem poet point pole
police policy polite pond pool poor pop popular port pose position possess post pot potato
pound pour powder power praise pray precise predict prefer prepare present press pretty
prevent price pride priest prime prince print prior prison private prize probable problem
proceed process produce product profile profit program progress project promise prompt proof
proper propose prospect protect proud prove provide public pull pulse pump punch pupil
pure purple purpose push put puzzle qualify quality quantity quarter queen question quick
quiet quit quite quiz quote rabbit race radio rail rain raise rally range rank rapid rare
rate rather raw reach react read ready real realm rear reason rebel recall receive recent
recipe record red reduce refer reflect reform refuse regard region regret regular rehearse
reign relate relax release relief rely remain remark remind remote remove rent repair
repeat replace reply report represent require rescue research resemble reserve resign
resist resolve resort resource respect respond rest result return reveal revenue review
reward rice rich ride right ring rise risk river road roar roast rock rode role roll roof
room root rope rose rough round route row royal rub rude rug ruin rule run rural rush rust
sad safe sail salad sale salt same sample sand sane sap sat save say scale scan scar
scene school science scope score scout scrap screen screw sea seal search season seat
second secret section secure see seed seek seem seen segment seize select self sell send
sense sent series serious serve session set settle seven several severe sew sex shade shaft
shake shall shame shape share sharp shave she shed sheep sheet shelf shell shift shine
ship shirt shock shoe shoot shop shore short shot should shoulder shout show shut shy sick
side sigh sight sign silk silly silver similar simple since sing single sink sir sister sit
site six size skate ski skill skin skirt sky slam slap slave sleep slice slide slim slip
slot slow small smart smell smile smoke smooth snake snap snip snow so soap social sock
soda sofa soft soil solar sold sole solid solve some son song soon sore sorry sort soul
sound soup source south space spare spark speak special speed spell spend spice spin
spirit split spoil spoke spoon sport spot spray spread spring square squeeze stable staff
stage stain stair stake stale stamp stand star stare start state station stay steady steak
steal steam steel steep steer stem step stick stiff still sting stir stock stole stone
stool stop store storm story stove straight strange strap straw stray stream street stress
stretch strict strike string strip stroke strong struggle stuck study stuff style sub such
suck sudden suffer sugar suggest suit sum summer sun super supply support suppose sure
surface surge surgery surprise surround survey survive suspect sustain swallow swan swap
swear sweat sweep sweet swell swift swim swing switch sword symbol symptom system table
tail take tale talk tall tame tan tank tap tape target task taste tax tea teach team tear
tease tech tell ten tend tense tent term test text than thank that the their them then
there these they thick thin thing think third this those though thought thread threat
three throat through throw thumb thus ticket tide tie tight tile till time tin tiny tip
tire title to toast today toe together toilet told toll tomato tone tongue tonight too tool
tooth top topic torch total touch tough tour toward towel tower town toy trace track trade
trail train trait trap trash travel tray tread treat tree trend trial tribe trick tried
trim trip troop tropic trouble truck true trust truth try tube tuck tug tune turf turn
twig twin twist two type ugly ultimate uncle under unit unite unity until unto upon upper
upset urban urge urn us use used user usual utter vacant vague vain valid valley value
van vapor vary vast vault veil vein velvet vent venue verb verse very veto via vice
victim video view villa vine vinyl violin viper viral virtual virus visa visit visual
vital vivid vocal voice void volt vote vow voyage wage waist wait wake walk wall wander
want war warm warn warp was wash waste watch water wave wax way weak wealth wear weary
web wed week weep weigh weird welcome well west wet whale what wheat wheel when where
which while whip whirl whisk white who whole whom whose why wide widow width wife wild
will win wind wine wing wink winner winter wipe wire wise wish with within without
witness wolf woman wonder wood wool word work world worm worn worry worse worst worth
would wound wrap wreck wrist write wrong wrote yard yarn year yeast yell yellow yes yet
yield yoga yolk you young your youth zone zoom
`.trim().split(/\s+/);

export const WORDS = new Set(WORD_TEXT);

/** Is this string a real word in the list (3+ letters)? */
export function isWord(text) {
  const w = String(text || '').toLowerCase();
  return w.length >= 3 && WORDS.has(w);
}

/** Count how many times each letter appears. */
export function letterCounts(text) {
  const counts = new Map();
  for (const ch of String(text).toLowerCase()) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }
  return counts;
}

/**
 * Find the best word formable from the given letters (a multiset of
 * single letters, plus optional wild tiles). Longest first, then the
 * first found. Returns the word, or null when nothing fits.
 */
export function findWordFromLetters(letters, wilds = 0) {
  const have = letterCounts(letters.join(''));
  let best = null;
  for (const word of WORDS) {
    if (word.length < 3 || word.length > letters.length + wilds) continue;
    if (best && word.length <= best.length) continue;
    const need = letterCounts(word);
    let wildLeft = wilds;
    let ok = true;
    for (const [ch, n] of need) {
      const got = have.get(ch) || 0;
      if (got < n) {
        const short = n - got;
        if (short <= wildLeft) wildLeft -= short;
        else { ok = false; break; }
      }
    }
    if (ok) best = word;
  }
  return best;
}

/** For a word, which letters on the board would it use (for Hint highlight). */
export function wordNeeds(word) {
  return letterCounts(word);
}
