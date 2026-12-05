/* From brief to feed: real client jobs, walked through from the brief to what went live.
   Every piece gets its own block: video, concept, how it's shot, script, result. */
(function () {
  const L = (u, t) => ({ u, t });
  const IG = (id) => "https://www.instagram.com/reel/" + id + "/";

  /* ============ CASE 1: Mostafa Shobeir × Paragon | Adeer ============ */
  const SHOBEIR = {
    tab: "Mostafa Shobeir × Paragon | Adeer",
    lead: "Launching goalkeeper Mostafa Shobeir as the face of Paragon | Adeer. One evening, five pieces: a reveal, a signing carousel, a film and stories made for media hubs, and a sit-down interview.",
    calNote: "Everything was shot in one evening, then released across launch week. Tap a piece to jump to it.",
    client: "Paragon | Adeer", img: "projects/shobeir/", ext: ".webp",
    period: "Ambassador launch · Sept 2026",
    brief: {
      ask: [
        "Announce Mostafa Shobeir, Egypt's national-team goalkeeper, as the new Paragon | Adeer ambassador.",
        "Make it feel like a signing, not an ad.",
        "Tie him to Sumou Boulevard: sport, community, a healthy way of living.",
        "Everything comes from one evening: the signing event."
      ],
      notes: [
        ["Goal", "A launch week people talk about, and a face for Sumou Boulevard's sport and lifestyle story."],
        ["Audience", "Football fans who follow Shobeir, and buyers who follow the brand."],
        ["Tone", "Calm, confident, premium. Like the man himself between the posts."],
        ["Deliverables", "An announcement reel, a signing carousel, a film and stories for media hubs, and a sit-down interview."],
        ["On the day", "One shoot, every format. Every set-up planned before he walked in."]
      ]
    },
    strategy: {
      line: ["Let the name speak first,", "then make it ours."],
      why: "Everyone knows Shobeir's face, so the reveal plays with that: we hold his identity back and let people guess. Once he's revealed, the signing coverage proves the partnership is real, and the interview shows the person behind the gloves, in values that match Sumou Boulevard.",
      pillars: [["The Reveal", "Curiosity first: who is it?"], ["The Signing", "Proof: it's official, it happened."], ["Beyond the Gloves", "The person, his story, and why Sumou."]],
      channels: ["Instagram Reels", "Instagram posts", "Stories", "@paragon.adeer"]
    },
    campaigns: [
      { id: "reveal", name: "The Reveal", tag: "Announcement", color: "#D8B677", when: "Launch day",
        goal: "Turn the announcement into a moment people stop for.", job: "Reach and shares on launch day",
        serves: "Opens the strategy: the name speaks first, and the brand appears only at the very end." },
      { id: "signing", name: "The Signing", tag: "Coverage", color: "#7FA6FF", when: "Launch day + 1",
        goal: "Show the partnership is real: the pen, the ball, the people in the room.", job: "Saves and comments from the brand's audience",
        serves: "Carries the strategy: after the reveal, the coverage makes it ours." },
      { id: "gloves", name: "Beyond the Gloves", tag: "Interview", color: "#E59AA8", when: "Launch week",
        goal: "Let people meet the man, and connect him to Sumou Boulevard.", job: "Watch time and follows",
        serves: "Closes the strategy: his values become the brand's values." }
    ],
    week: { label: "Launch week · September 2026", days: [["Sat", 12], ["Sun", 13], ["Mon", 14], ["Tue", 15], ["Wed", 16], ["Thu", 17], ["Fri", 18]],
      posts: { 16: ["reveal", "interview"], 17: ["signing"] }, shoot: 15, more: ["recap", "night"] },
    order: ["reveal", "signing", "recap", "night", "interview"],
    pieces: {
      reveal: { c: "reveal", title: "A name that needs no introduction", format: "Reel · announcement", date: "Sept 16",
        hook: "Only his shoes. Then half a face. Who is it?",
        concept: "A slow reveal in six shots: shoes, half a face, then Mostafa in his goalkeeper gloves introducing himself. He covers the lens with his glove, and when the hand moves away we're at the Paragon | Adeer event.",
        why: "Fans know him instantly, so hiding him is the hook. The glove covering the lens is a goalkeeper's move, and it's the cut that takes us from the person to the partnership.",
        target: "Reach on launch day: a reveal makes people watch to the end and send it on.",
        shoot: { kind: "reveal", rows: [["Camera", "One camera, locked off at his eye level for the reveal shots."], ["Framing", "Shoes in close-up, half-face close-up, then a medium shot for the introduction."], ["The transition", "He raises the gloved hand straight into the lens to black, and we cut on the dark frame to the event."], ["Light", "Warm practical light of the venue, nothing that looks like a studio."], ["Sound", "Lav mic for his two lines, everything else is music."]] },
        frames: [["s-shoes", "Shot 1 · the shoes"], ["s-back", "Building up the walk-in"], ["s-portrait", "Shot 4 · hand covers the lens"], ["s-sign-wide", "Shot 5 · the event"]],
        palette: ["#14100C", "#C8892E", "#EDE3CF", "#2F4A2C"], mood: ["mystery", "slow reveal", "warm night", "confident"],
        refs: [L("https://www.instagram.com/p/Dc60TQ_tMJ_/", "Announcement ref 1"), L("https://www.instagram.com/p/DbSl5XLMTI3/", "Announcement ref 2"), L("https://www.instagram.com/p/DF0iLsFNlWH/", "Announcement ref 3"), L("https://www.instagram.com/p/DcAt0I6Mjhg/", "Announcement ref 4"), L("https://www.instagram.com/p/Dbv5DzRoFPI/", "Announcement ref 5")],
        cols: ["Shot", "Picture", "Line"],
        script: [["1", "Close-up of Mostafa's shoes. Only his feet, no identity.", "—"], ["2", "Close-up of half his face, looking into the lens. Still not fully revealed.", "—"], ["3", "Medium shot: full reveal, wearing his goalkeeper gloves.", "“I'm Mostafa Shobeir. I'm a professional football player.”"], ["4", "He raises his gloved hand until it covers the lens. The frame goes dark.", "—"], ["5", "Hand moves away: he's at the event, Paragon | Adeer branding behind him.", "—"], ["6", "Straight to camera.", "“Today, I'm happy to be here with Paragon Adeer.”"]],
        video: "reveal", poster: "reveal", link: IG("DdWwek3oHNL"), stats: [["Likes", "9,237"], ["Posted", "Sept 16"]] },
      signing: { c: "signing", title: "The moment it became official", format: "Post · photo carousel", date: "Sept 17",
        hook: "The two of them laughing, ball in hand.",
        concept: "A look back at the signing as a seven-slide carousel: it opens on the key art of his glove and the ball, then moves through the signing, the guests, the dinner and the group photo, with short moving slides between the photos.",
        why: "A carousel lets people swipe through the evening at their own pace, and each slide is framed with the Sumou Boulevard and Paragon | Adeer marks.",
        target: "Saves and swipes: people go through every slide to find who was there.",
        shoot: { kind: "handheld", rows: [["Camera", "A stills camera alongside the video crew, flash-free so the room keeps its warm light."], ["Moments", "Portraits with guests, close-ups of the signing, the long dinner table, one group photo."], ["Moving slides", "Short clips from the video shoot, cut to loop for 2 seconds."], ["Frame", "Black frame, SumouBlvd. top left and Paragon | Adeer top right on every slide."], ["Key art", "His gloved hand holding a ball on navy, Sumou Boulevard × Mostafa Shobeir."]] },
        frames: [["post-1", "Portrait with a guest"], ["post-2", "Signing the ball"], ["post-3", "Dinner and the group"], ["post-4", "Key art"]],
        palette: ["#0A0A0A", "#C8892E", "#F4EEE3", "#0D2747"], mood: ["warm", "editorial", "framed", "celebration"],
        refs: [L("https://www.instagram.com/p/DReaX0vjRLI/", "Coverage ref 1"), L("https://www.instagram.com/p/DUQ218yDXrG/", "Coverage ref 2")],
        cols: ["Slide", "Picture", "Type"],
        script: [["1", "Glove holding the ball on navy: Sumou Boulevard × Mostafa Shobeir", "Key art"], ["2", "Signing the ball, framed portrait", "Photo"], ["3", "Pen on the ball, close", "Moving slide"], ["4", "Mostafa with a guest, signed ball in hand", "Photo"], ["5", "Hands turning the signed ball", "Moving slide"], ["6", "Dinner table and the group photo", "Photo"], ["7", "The rooftop dinner", "Moving slide"]],
        gallery: [["post-4"], ["post-2"], ["post-clip1", 1], ["post-1"], ["post-clip2", 1], ["post-3"], ["post-clip3", 1]],
        poster: "post-4", link: "https://www.instagram.com/p/DdY-OKTiKoe/", stats: [["Likes", "169"], ["Posted", "Sept 17"]] },
      recap: { c: "signing", title: "The signing film", format: "Reel · for media hubs", date: "Launch week",
        hook: "Walking up the red stairs, back to camera.",
        concept: "A cinematic film of the whole signing, cut for sports and news media hubs to post: the walk in, the contract, signing balls and a framed photo, the people around him, ending on his hand to the lens.",
        why: "Media hubs reach football fans who don't follow the brand. A clean, story-led film is easy for them to post as news, so the partnership travels beyond our own page.",
        target: "Reach beyond @paragon.adeer: the news is carried by the pages fans already follow.",
        shoot: { kind: "handheld", rows: [["Camera", "Handheld on a gimbal, moving with him through the venue."], ["Framing", "Low angle on the feet for the walk-in, wide for the signing table, tight inserts on the pen."], ["Coverage", "Every moment shot twice: once wide for context, once close for detail."], ["Light", "The venue's warm practicals and shelf lights, exposed for skin."], ["Sound", "Music-led, with room sound under the signing."]] },
        frames: [["s-sign-wide", "Signing the book"], ["s-sign-frame", "Signing the framed photo"], ["s-ball-pair", "Signed balls for the guests"], ["s-back", "The walk-in"]],
        palette: ["#14100C", "#C8892E", "#EDE3CF", "#2F4A2C"], mood: ["warm", "intimate", "handheld", "celebration"],
        refs: [L("https://www.instagram.com/p/DReaX0vjRLI/", "Coverage ref 1"), L("https://www.instagram.com/p/DUQ218yDXrG/", "Coverage ref 2")],
        cols: ["Beat", "Picture", "Feel"],
        script: [["1", "Feet on the red stairs, then the walk in from behind", "Build-up, no face yet"], ["2", "Wide: the signing table under the shelves", "The moment itself"], ["3", "Close-ups: pen on the ball, pen on the frame", "Detail, texture"], ["4", "Photos with guests, signed balls", "Warmth, people"], ["5", "Rooftop at night, guests laughing", "The city around it"], ["6", "He raises his hand to the lens", "The sign-off"]],
        video: "signing", poster: "signing", stats: [] },
      night: { c: "signing", title: "The night", format: "Stories · for media hubs", date: "Launch week",
        hook: "A handshake at the door.",
        concept: "A fast vertical cut of the evening for media hubs to share in their stories: guests arriving, gifts, the long dinner table on the rooftop and the framed photo hand-over.",
        why: "Stories are where hubs post same-day news. A short, ready-made cut lets them share the night while it's still happening.",
        target: "Same-day reach through the hubs' stories, pointing fans back to the brand.",
        shoot: { kind: "handheld", rows: [["Camera", "Handheld, moving between guests, never posed."], ["Framing", "Mid shots of people together, one wide of the rooftop table to place us."], ["Timing", "Shot through the whole evening, from arrivals to dinner."], ["Light", "Night: rooftop string lights and city glow, lifted in the grade."], ["Sound", "Music-led."]] },
        frames: [["n-handshake", "Arrivals"], ["n-frame-pair", "The framed photo"], ["n-balls", "Signed balls"], ["n-dinner", "Rooftop dinner"]],
        palette: ["#101318", "#D9A24A", "#F1E6D0", "#33513A"], mood: ["social", "golden", "rooftop", "family"],
        refs: [L("https://www.instagram.com/p/DReaX0vjRLI/", "Coverage ref 1"), L("https://www.instagram.com/p/DUQ218yDXrG/", "Coverage ref 2")],
        cols: ["Beat", "Picture", "Feel"],
        script: [["1", "Handshakes at the door", "Welcome"], ["2", "Group photos with signed balls", "Celebration"], ["3", "The framed photo hand-over", "A personal touch"], ["4", "Wide of the rooftop dinner", "Community"], ["5", "Group shot to close", "Together"]],
        video: "night", poster: "night", stats: [] },
      interview: { c: "gloves", title: "Beyond the gloves. Beyond the game.", format: "Reel · sit-down interview", date: "Sept 16",
        hook: "“What did you want to be as a kid?”",
        concept: "A sit-down with Mostafa about where it started, the turning points, pressure, the World Cup and the Messi penalty, and his family's football legacy. A second set of questions connects his view of sport to Sumou Boulevard.",
        why: "Fans know the goalkeeper. The interview lets them meet the person, and lets him say in his own words why sport and community belong in a place like Sumou.",
        target: "Watch time and follows: long-form answers keep fans watching.",
        shoot: { kind: "interview", rows: [["Camera", "Seated interview, camera at his eye level, a little off-axis."], ["Framing", "Medium close-up for answers, with a wider angle to cut to."], ["Eye line", "He talks to the interviewer just beside the lens, not into it."], ["Light", "Soft key from one side, the room's warm lights kept in the background."], ["Sound", "Lav mic, quiet room, questions asked in Arabic."]] },
        frames: [["s-talk", "In conversation"], ["s-portrait", "To camera"], ["n-sign", "His signature"], ["n-frame", "His story in a frame"]],
        palette: ["#0E0D0C", "#B8873C", "#E9E2D4", "#3B3F45"], mood: ["honest", "close", "quiet", "proud"],
        refs: [L("https://www.instagram.com/p/DW6azhgI7ce/", "Interview ref 1"), L("https://www.instagram.com/p/DWio-z-jMH-/", "Interview ref 2"), L("https://youtu.be/TNOm1bojYEk", "YouTube ref 1"), L("https://youtu.be/P8B5RRXmn4I", "YouTube ref 2"), L("https://youtu.be/dL7kxDkll2I", "YouTube ref 3")],
        cols: ["#", "Question (asked in Arabic)", "Thread"], rtl: true,
        script: [["1", "كان نفسك تطلع ايه وانت صغير؟", "Where it started"], ["2", "إمتى كانت أول لحظة حسيت فيها إنك ممكن تبقى حارس مرمى كبير؟", "The spark"], ["3", "إزاي بتتعامل مع الضغط، خصوصًا إن أي خطأ من حارس المرمى بيكون واضح جدًا؟", "Pressure"], ["4", "احكيلنا عن إحساسك في اللحظة اللي وقفت فيها قدام ليونيل ميسي في ركلة الجزاء", "The big moment"], ["5", "إيه الحاجات اللي تعلمتها من تجربة والدك، وإيه الإضافات اللي بتحاول تقدمها بطريقتك؟", "Family legacy"], ["6", "من وجهة نظرك كرياضي، إيه أهمية إن المطور العقاري يهتم بالرياضة وأسلوب الحياة الصحي داخل مشروعاته؟", "Why Sumou"], ["7", "لو هتوصف رؤيتك لـSumou Boulevard من منظور رياضي، هتوصفها بإيه؟", "Why Sumou"]],
        video: "interview", poster: "interview", link: IG("DdW93b0IYJp"), stats: [["Likes", "2,492"], ["Posted", "Sept 16"]] }
    }
  };

  /* ============ CASE 2: Befit Living × Sumou Boulevard ============ */
  const BPAL = ["#121214", "#6F6BD8", "#8E8C88", "#E8A33D"];
  const CAMS = "Three cameras: A-cam front-on at eye level for the main answer, B-cam from the left side for a second angle, and a free-moving C-cam for close-ups of hands and details (the black-and-white shots).";
  const SOFA = (who, tube) => ({ kind: "interview3", tube, rows: [["Cameras", CAMS], ["Framing", "A-cam holds the whole seated figure on the grey sofa, with room above for the series title; B-cam is tighter from the side."], ["Lighting", "Key light at 45° to the speaker from the right, white. Fill light from the left, warm yellow. Back light: an RGB tube on the wall behind, " + tube + "."], ["Set", "Concrete wall, a plant on one side, the Befit Living logo top centre. The same set for all five, so only the person and the tube colour change."], ["Sound", "Lav mic, " + who + " answering in their own words."]] });
  const BEFIT = {
    tab: "Befit Living × Sumou Boulevard",
    lead: "The Anatomy of Wellbeing: a testimonial series for Befit Living at Sumou Boulevard. Five speakers, five sides of one place, released one episode a day, then joined into one film.",
    calNote: "A teaser, then one episode a day for five days, then the full film and two long-form cuts a month later. Tap a piece to jump to it.",
    client: "Paragon | Adeer · Sumou Boulevard", img: "projects/befit/", ext: ".jpg",
    period: "Testimonial series · Sept–Nov 2026",
    files: { teaser: "p-teaser", e1: "p-e1", e2: "p-e2", e3: "p-e3", e4: "p-e4", e5: "p-e5", fullfilm: "p-fullfilm", bdeep: "p-bdeep", rdeep: "p-rdeep" },
    brief: {
      ask: [
        "A testimonial reel with five speakers, each covering one side of Befit Living.",
        "Show Befit Living as more than a gym: a place where movement, wellbeing and community are part of everyday life.",
        "Every speaker gives a different perspective, so the edit feels like one story, never repeated answers.",
        "Answer five questions: the experience, the offering, the design, the wellness, the community."
      ],
      notes: [
        ["Speakers", "Bedier Rezk (CEO, Paragon | Adeer), Omar Nasser (CSO), Raef Fahmy (project architect), Katharina Jaeger (founder, The Code), Ali Mazhar (founder, Befit360)."],
        ["One job each", "Experience, offering, design, wellness, community. One core question per speaker."],
        ["Keep-out lists", "Every speaker got a list of what not to talk about, so no two answers overlap."],
        ["Structure", "Experience → Offering → Design → Wellness → Community."],
        ["Questions", "Written per speaker, in Arabic and in a mixed Arabic-English version for the shoot."]
      ]
    },
    strategy: {
      line: ["Five voices,", "one anatomy."],
      why: "Five experts talking about one place can easily blur together. So each one owns a single question, from the why to the design, and the series is named after the idea: The Anatomy of Wellbeing. Released one episode a day, it builds a habit; joined into one film, it shows the whole body.",
      pillars: [["The Teaser", "Five faces, no answers yet."], ["The Episodes", "One voice, one part, one day."], ["The Full Picture", "Joined into one story, then deeper cuts."]],
      channels: ["Instagram Reels", "@paragon.adeer", "Sumou Boulevard launch content"]
    },
    campaigns: [
      { id: "tease", name: "The Teaser", tag: "Awareness", color: "#D8B677", when: "Sept 28",
        goal: "Make people curious about five faces before anyone speaks.", job: "Reach and saves before the series starts",
        serves: "Opens the strategy: five voices are introduced as one group, one conversation." },
      { id: "anat", name: "The Anatomy of Wellbeing", tag: "Episodic series", color: "#8FA2FF", when: "Sept 29 – Oct 3",
        goal: "One episode a day, each one a different part of Befit Living.", job: "Likes and returning viewers across five days",
        serves: "Carries the strategy: each voice is one part of the anatomy, and none repeats another." },
      { id: "full", name: "The Full Picture", tag: "Testimonial + deep dives", color: "#E59AA8", when: "November",
        goal: "Join the five parts into one film, then go deeper with the two key voices.", job: "Watch time on the long cuts",
        serves: "Closes the strategy: the five voices become one story about one place." }
    ],
    timeline: { label: "Sept 28 – Nov 8, 2026", items: [["Sept 28", ["teaser"]], ["Sept 29", ["e1"]], ["Sept 30", ["e2"]], ["Oct 1", ["e3"]], ["Oct 2", ["e4"]], ["Oct 3", ["e5"]], ["Nov 2", ["fullfilm"]], ["Nov 5", ["bdeep"]], ["Nov 8", ["rdeep"]]] },
    order: ["teaser", "e1", "e2", "e3", "e4", "e5", "fullfilm", "bdeep", "rdeep"],
    pieces: {
      teaser: { c: "tease", title: "Five perspectives walk into a conversation", format: "Reel · teaser", date: "Sept 28",
        hook: "A black-and-white grid of five people. Nobody has spoken yet.",
        concept: "A short teaser that introduces the five speakers together, ending on Befit Living and Sumou Boulevard. It promises five parts and five voices, coming soon.",
        why: "A teaser turns five separate interviews into an event people wait for.",
        target: "Reach and saves before episode one.",
        shoot: { kind: "teaser", rows: [["Source", "Cut from the five interview shoots: the C-cam's close-ups of hands and details, plus the A-cam portraits."], ["Look", "Black and white, so nobody is introduced yet; colour comes with the episodes."], ["Framing", "A grid of all five, then single portraits in quick cuts."], ["Type", "Befit Living and Sumou Boulevard marks, then the promise."], ["Sound", "Music only."]] },
        frames: [["teaser", "The five, in black and white"], ["e1", "Episode 1 look"], ["e3", "Episode 3 look"], ["e5", "Episode 5 look"]],
        palette: ["#0E0E0E", "#F2F2F2", "#8E8C88", "#6F6BD8"], mood: ["monochrome", "mystery", "five", "coming soon"],
        cols: ["Beat", "Picture", "Text"],
        script: [["1", "Black-and-white cuts of the five speakers", "—"], ["2", "Grid of all five", "Befit Living · Sumou Boulevard"], ["3", "End card", "Five parts. Five voices. Coming soon."]],
        video: "teaser", poster: "teaser", link: IG("Dd14tsxoH-6"), stats: [["Likes", "337"], ["Posted", "Sept 28"]] },
      e1: { c: "anat", title: "Ep. 1 · The Intention", who: "Bedier Rezk · CEO, Paragon | Adeer", format: "Reel · episode 1", date: "Sept 29",
        hook: "“The anatomy begins with the why.”",
        concept: "Bedier sets up the big picture: what Befit Living brings to Sumou Boulevard, why each collaborator was chosen, and how it takes the Befit philosophy beyond four walls.",
        why: "The CEO opens the series, so the why comes from the person who decided it.",
        target: "Sets the tone for the next four days.",
        shoot: SOFA("Bedier", "set to violet for this episode"),
        frames: [["e1", "Bedier on set"], ["teaser", "Series look"], ["fullfilm", "On location"], ["bdeep", "The master plan"]],
        palette: BPAL, mood: ["calm", "vision", "sculpted light", "confident"],
        cols: ["#", "What he covers", "Kept out"],
        script: [["1", "What Befit Living brings to Sumou Boulevard", "The general vision of Sumou"], ["2", "Why every collaborator is there, and what each adds", "Paragon's development philosophy"], ["3", "One feature that sums up the Befit Living idea", "Detailed wellness strategy"], ["4", "How people fit it into their daily routine", "\"Future of living\" clichés"]],
        video: "e1", poster: "e1", link: IG("Dd4KxBRINEF"), stats: [["Likes", "222"], ["Posted", "Sept 29"]] },
      e2: { c: "anat", title: "Ep. 2 · The Community", who: "Ali Mazhar · founder, Befit360", format: "Reel · episode 2", date: "Sept 30",
        hook: "“What makes a place feel like home?”",
        concept: "Ali on building more than a neighbourhood: a community designed to move, connect and live together, for every age and fitness level.",
        why: "Energy and belonging come best from the person who builds the community every day.",
        target: "The most-liked episode: community is what people relate to.",
        shoot: SOFA("Ali", "set to teal for this episode"),
        frames: [["e2", "Ali on set"], ["teaser", "Series look"], ["fullfilm", "On location"], ["e3", "Same set, different light"]],
        palette: ["#121214", "#3F8F8C", "#8E8C88", "#E8A33D"], mood: ["energy", "belonging", "warm", "open"],
        cols: ["#", "What he covers", "Kept out"],
        script: [["1", "The original idea behind Befit Living", "Repeating the full Wellness Loop"], ["2", "Why community is at the centre", "Only equipment or training talk"], ["3", "How it differs from a traditional gym", "Sumou's complete strategy"], ["4", "How every age and level can take part", "A members-only gym feel"]],
        video: "e2", poster: "e2", link: IG("Dd6prHMIj9G"), stats: [["Likes", "555"], ["Posted", "Sept 30"]] },
      e3: { c: "anat", title: "Ep. 3 · The Wellbeing", who: "Katharina Jaeger · founder, The Code", format: "Reel · episode 3", date: "Oct 1",
        hook: "“What if wellbeing was felt before it was defined?”",
        concept: "Katharina on the Wellness Loop: how wellbeing, hospitality (including Hilton) and the small details come together across Sumou Boulevard.",
        why: "Wellness is the strategy behind Befit Living, so it needs its own expert voice.",
        target: "Shows wellness is more than exercise.",
        shoot: SOFA("Katharina", "set to a deep violet for this episode"),
        frames: [["e3", "Katharina on set"], ["teaser", "Series look"], ["fullfilm", "On location"], ["e2", "Same set, different light"]],
        palette: ["#121214", "#7A62E0", "#EDE6DA", "#E8A33D"], mood: ["soft", "considered", "hospitality", "detail"],
        cols: ["#", "What she covers", "Kept out"],
        script: [["1", "The wellness idea behind Sumou Boulevard", "Specific fitness classes"], ["2", "What the Wellness Loop is", "Wellness as exercise only"], ["3", "Where Befit Living fits in it", "Repeating the architecture"], ["4", "How Hilton and the rest add to it", "General claims not tied to Sumou"]],
        video: "e3", poster: "e3", link: IG("Dd9XHCKomiE"), stats: [["Likes", "233"], ["Posted", "Oct 1"]] },
      e4: { c: "anat", title: "Ep. 4 · The Value", who: "Omar Nasser · Chief Sales Officer", format: "Reel · episode 4", date: "Oct 2",
        hook: "“How does Befit Living make your life easier?”",
        concept: "Omar on the units and offering around Befit Living, and the idea of bringing the places you need closer to the life you want.",
        why: "Buyers need the practical side: what's offered, where, and why being next to Befit Living adds value.",
        target: "The sales voice of the series, informative, not pushy.",
        shoot: SOFA("Omar", "turned down so the concrete reads neutral, the most businesslike look of the five"),
        frames: [["e4", "Omar on set"], ["teaser", "Series look"], ["bdeep", "The master plan"], ["fullfilm", "On location"]],
        palette: ["#121214", "#9AA7B8", "#8E8C88", "#E8A33D"], mood: ["clear", "practical", "steady", "value"],
        cols: ["#", "What he covers", "Kept out"],
        script: [["1", "Types of units around Befit Living", "Deep architecture talk"], ["2", "Sizes, floors, locations, views", "Why the master plan looks like this"], ["3", "Access and what's around it", "Repeating Bedier's experience"], ["4", "The value of being close to Befit Living", "Repeating Ali's community talk"]],
        video: "e4", poster: "e4", link: IG("DeAzQA5odfJ"), stats: [["Likes", "448"], ["Posted", "Oct 2"]] },
      e5: { c: "anat", title: "Ep. 5 · The Design", who: "Raef Fahmy · project architect", format: "Reel · episode 5", date: "Oct 3",
        hook: "“What if design could shape the way we live?”",
        concept: "Raef on the thinking behind Befit Living, where architecture, landscape and community come together with intention.",
        why: "Omar says what is offered; Raef explains why it was designed and placed that way.",
        target: "Closes the series on the details.",
        shoot: SOFA("Raef", "turned down for a darker, more graphic look that suits the architect"),
        frames: [["e5", "Raef on set"], ["rdeep", "Long-form set-up"], ["fullfilm", "Plans on the table"], ["bdeep", "The master plan"]],
        palette: ["#101012", "#5E6BD0", "#8E8C88", "#C9A96E"], mood: ["precise", "graphic", "intent", "detail"],
        cols: ["#", "Question (asked in Arabic)", "Thread"], rtl: true,
        script: [["1", "من وجهة نظرك كمعماري، إزاي بتشوف العمارة بشكل عام؟ وإيه اللي يخلي المشروع بالنسبة لك أكتر من مجرد مبنى شكله كويس؟", "His view"], ["2", "لما بتبدأ أي مشروع، إيه أول حاجة بتفكر فيها: شكل المبنى، تجربة الناس، حركة الناس، ولا علاقة المشروع بالمكان حواليه؟", "How he starts"], ["3", "لما بدأت تفكر في Befit Living، إيه كان الـarchitectural direction أو الفكرة الأساسية اللي حبيت المشروع يتبني حواليها؟", "The idea"], ["4", "إزاي طبيعة Befit Living أثرت على طريقة تصميمك للمداخل، الحركة، المساحات المفتوحة، وأماكن التجمع؟", "Movement"], ["5", "إزاي التصميم نفسه بيشجع الناس إنها تتحرك، تقابل بعض، وتتفاعل مع المكان؟", "Interaction"], ["6", "وإزاي شايف إن Befit Living، لما يكتمل، هيغير تجربة الناس داخل Sumou Boulevard ككل؟", "The future"]],
        video: "e5", poster: "e5", link: IG("DeCd-jeKIo9"), stats: [["Likes", "291"], ["Posted", "Oct 3"]] },
      fullfilm: { c: "full", title: "Five perspectives, one place", format: "Reel · full testimonial", date: "Nov 2",
        hook: "“What happens when wellbeing becomes part of the way a place is designed?”",
        concept: "The five episodes joined into one film, in the order the brief set: experience, offering, design, wellness, community, with B-roll of the plans and the site between voices.",
        why: "The episodes worked on their own. Together they tell the full story of Befit Living.",
        target: "One film the brand can use long after the launch.",
        shoot: { kind: "edit", rows: [["Source", "The five interviews (A-cam and B-cam angles) plus B-roll."], ["B-roll", "Hands over architectural plans and models, shot close by the moving C-cam."], ["Structure", "Experience → Offering → Design → Wellness → Community, one voice per part."], ["Rhythm", "Each speaker gets one strong line, then the next voice picks up the thought."], ["Sound", "Interview audio carries it, music underneath."]] },
        frames: [["fullfilm", "Plans on the table"], ["e1", "Experience"], ["e4", "Offering"], ["e2", "Community"]],
        palette: BPAL, mood: ["connected", "complete", "documentary", "calm"],
        cols: ["Part", "Speaker", "Core question"],
        script: [["1", "Bedier Rezk · Experience", "What will people see and do there?"], ["2", "Omar Nasser · Offering", "What is offered around it, and what value does it create?"], ["3", "Raef Fahmy · Design", "Why was it designed and placed this way?"], ["4", "Katharina Jaeger · Wellness", "How does it fit the Wellness Loop?"], ["5", "Ali Mazhar · Community", "How will Befit bring it to life?"]],
        video: "fullfilm", poster: "fullfilm", link: IG("DfPfG7QjUvS"), stats: [["Likes", "155"], ["Posted", "Nov 2"]] },
      bdeep: { c: "full", title: "More than a collection of buildings", who: "Bedier Rezk · long-form", format: "Reel · deep dive", date: "Nov 5",
        hook: "“What makes a development more than a collection of buildings?”",
        concept: "A longer cut with Bedier on how Befit Living fits what Sumou Boulevard is designed to be: a place for like-minded people to weave wellbeing into everyday life.",
        why: "The CEO's full answer, for people who watched the series and want more.",
        target: "Watch time from the most engaged viewers.",
        shoot: { kind: "edit", rows: [["Source", "Bedier's full interview."], ["B-roll", "Aerial of the master plan to open, with the three pillars written on screen."], ["Framing", "Same sofa set as the series, so it reads as part of it."], ["Length", "Longer than the episodes: whole answers, not single lines."], ["Sound", "His voice leads, light music."]] },
        frames: [["bdeep", "The master plan"], ["e1", "Bedier"], ["fullfilm", "On location"], ["teaser", "Series look"]],
        palette: ["#121214", "#C8A36A", "#8E8C88", "#6F6BD8"], mood: ["vision", "scale", "calm", "aerial"],
        cols: ["Beat", "Picture", "Line"],
        script: [["1", "Aerial of the master plan", "Sumou Boulevard is based on three main pillars"], ["2", "Bedier on set", "The thinking behind it"], ["3", "Close to camera", "Befit Living as part of the bigger vision"]],
        video: "bdeep", poster: "bdeep", link: IG("DfXgNJAoq0t"), stats: [["Likes", "136"], ["Posted", "Nov 5"]] },
      rdeep: { c: "full", title: "Can architecture change how we move?", who: "Raef Fahmy · long-form", format: "Reel · deep dive", date: "Nov 8",
        hook: "“Can architecture influence the way we move, interact and experience a place?”",
        concept: "A longer cut with Raef on design that goes beyond looks: how people use a space, move through it, and meet in it.",
        why: "For the people who care about the design, the full answer from the architect himself.",
        target: "Watch time on a niche, high-intent audience.",
        shoot: { kind: "interview3", tube: "off", rows: [["Cameras", "Same three-camera set-up; this cut leans on the B-cam angle from the left, with C-cam close-ups of his hands as he explains."], ["Framing", "Medium shot from the side, hands in frame."], ["Eye line", "To the interviewer beside the A-cam."], ["Lighting", "Key at 45° from the right (white), warm fill from the left. Seen from the side, the wall behind him reads bright and clean."], ["Sound", "Lav mic, questions in the mixed Arabic-English version."]] },
        frames: [["rdeep", "Raef, long-form"], ["e5", "Episode 5 set"], ["fullfilm", "Plans"], ["bdeep", "The master plan"]],
        palette: ["#F1EFEA", "#5E6BD0", "#8E8C88", "#121214"], mood: ["clear", "thoughtful", "light", "precise"],
        cols: ["#", "Question (asked in Arabic)", "Thread"], rtl: true,
        script: [["1", "لما الـDesign يطلع من الورق ويتبني فعليًا، إزاي بتتأكد إن الـFeeling اللي كنت متخيله في التصميم اتحقق على أرض الواقع؟", "From paper to site"], ["2", "إزاي الـDesign نفسه بيشجع الناس إنها تتحرك، تقابل بعض، وتتفاعل مع المكان؟ وإزاي الـArchitecture بتخلق Interaction بشكل طبيعي؟", "Interaction"], ["3", "وإزاي شايف إن Befit Living، لما يكتمل، هيغير الـOverall Experience للناس داخل Sumou Boulevard ككل؟", "The future"]],
        video: "rdeep", poster: "rdeep", link: IG("Dfe8FlACRui"), stats: [["Likes", "44"], ["Posted", "Nov 8"]] }
    }
  };

  const CASES = [SHOBEIR, BEFIT];
  let DATA = CASES[0];

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const root = document.getElementById("cProcess");
  if (!root) return;
  const camp = (id) => DATA.campaigns.find((c) => c.id === id);
  const img = (key) => DATA.img + ((DATA.files && DATA.files[key]) || key) + DATA.ext;
  const CH = [["brief", "The brief"], ["strategy", "Strategy"], ["campaigns", "Campaigns"], ["calendar", "Calendar"], ["pieces", "The pieces"], ["results", "Results"]];
  const chip = (id) => { const p = DATA.pieces[id], c = camp(p.c); return `<button class="cp-chip" data-go="${id}" data-c="${c.id}" style="--c:${c.color}"><b>${esc(p.format.split(" · ")[1] || p.format)}</b>${esc(p.title)}</button>`; };
  const hd = (n, t, s) => `<header class="cp-h"><span class="cp-n">${String(n).padStart(2, "0")}</span><div><h3>${t}</h3><p>${s}</p></div></header>`;

  // A small top-down plan of the set-up.
  function plan(kind, color) {
    const cam = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-11" y="-8" width="22" height="16" rx="3" fill="#F4EEE3"/><path d="M11 -5 L20 -9 L20 9 L11 5Z" fill="#F4EEE3"/></g>`;
    const person = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="${color}"/>`;
    const light = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#F2B33D"/><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#F2B33D" stroke-opacity=".4"/>`;
    const cone = (x, y1, y2) => `<path d="M${x} ${y1} L${x - 28} ${y2} L${x + 28} ${y2}Z" fill="#F4EEE3" opacity=".08"/>`;
    const lbl = (x, y, t) => `<text x="${x}" y="${y}" fill="#93A0C0" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle">${t}</text>`;
    let g = "";
    if (kind === "interview") g = `<rect x="40" y="14" width="180" height="24" rx="6" fill="#1A2030"/>${lbl(130, 30, "back wall / set")}${cone(130, 160, 86)}${person(130, 70)}${lbl(130, 100, "subject")}${light(46, 86)}${lbl(46, 110, "key")}${light(214, 54)}${lbl(214, 78, "back light")}${cam(130, 168, -90)}${lbl(130, 198, "camera · eye level")}<circle cx="182" cy="150" r="6" fill="#93A0C0"/>${lbl(196, 136, "interviewer")}`;
    else if (kind === "interview3") g = `<rect x="34" y="10" width="192" height="22" rx="6" fill="#1A2030"/><rect x="60" y="34" width="140" height="5" rx="2.5" fill="url(#rgb)"/>${lbl(130, 25, "wall · RGB tube")}${cone(130, 164, 82)}${person(130, 70)}${lbl(130, 99, "subject")}<path d="M130 70 L188 128" stroke="#FFFFFF" stroke-opacity=".25" stroke-dasharray="2 4"/><circle cx="196" cy="118" r="8" fill="#FFFFFF"/>${lbl(222, 108, "key · 45°")}<circle cx="38" cy="80" r="8" fill="#F2B33D"/>${lbl(38, 102, "fill · warm")}${cam(130, 172, -90)}${lbl(130, 200, "A · eye level")}${cam(46, 140, -45)}${lbl(46, 166, "B · left side")}<path d="M160 132 Q 200 150 206 172" stroke="${color}" stroke-width="2" fill="none" stroke-dasharray="4 4"/>${cam(206, 176, -120)}${lbl(226, 200, "C · moving")}`;
    else if (kind === "reveal") g = `${cone(130, 162, 76)}${person(130, 60)}${lbl(130, 34, "subject")}${cam(130, 170, -90)}${lbl(130, 198, "locked-off · eye level")}<path d="M148 72 Q 168 120 140 156" stroke="${color}" stroke-width="2" fill="none" stroke-dasharray="4 4"/>${lbl(204, 120, "glove to lens")}${light(46, 70)}${lbl(46, 94, "venue light")}`;
    else if (kind === "handheld") g = `${person(110, 64)}${person(170, 76)}${lbl(140, 34, "people in the room")}<path d="M40 170 Q 90 120 150 150 T 230 120" stroke="${color}" stroke-width="2" fill="none" stroke-dasharray="5 5"/>${cam(150, 150, -110)}${lbl(140, 198, "handheld · moves with it")}${light(225, 40)}${lbl(225, 64, "practicals")}`;
    else if (kind === "teaser") g = [0, 1, 2, 3, 4].map((i) => `<rect x="${26 + i * 44}" y="40" width="36" height="64" rx="4" fill="#2A2A2A"/><circle cx="${44 + i * 44}" cy="62" r="9" fill="#8E8C88"/>`).join("") + lbl(130, 130, "five shoots → one grid") + lbl(130, 152, "black & white");
    else g = `<rect x="26" y="40" width="58" height="96" rx="6" fill="#1A2030"/><rect x="100" y="40" width="58" height="96" rx="6" fill="${color}" opacity=".35"/><rect x="174" y="40" width="58" height="96" rx="6" fill="#1A2030"/>${lbl(55, 92, "voice")}${lbl(129, 92, "b-roll")}${lbl(203, 92, "voice")}${lbl(130, 162, "interviews + b-roll, cut as one")}`;
    return `<svg viewBox="0 0 260 210" role="img" aria-label="Set-up plan"><defs><linearGradient id="rgb" x1="0" x2="1"><stop offset="0" stop-color="#7A62E0"/><stop offset=".5" stop-color="#3FB5B0"/><stop offset="1" stop-color="#E59AA8"/></linearGradient></defs>${g}</svg>`;
  }

  function pieceBlock(id, n, total) {
    const p = DATA.pieces[id], c = camp(p.c);
    const video = p.gallery
      ? `<div class="cp-ig" data-ig><div class="cp-ig-h"><i></i><b>paragon.adeer</b><span>Sumou Boulevard</span></div>
          <div class="cp-ig-m"><div class="cp-ig-t">${p.gallery.map(([f, v]) => v ? `<video src="${DATA.img}${f}.mp4" poster="${img(f)}" muted loop playsinline preload="metadata"></video>` : `<img src="${img(f)}" alt="" draggable="false">`).join("")}</div>
          <button class="cp-ig-a cp-ig-p" aria-label="Previous slide">‹</button><button class="cp-ig-a cp-ig-n" aria-label="Next slide">›</button><span class="cp-ig-c">1/${p.gallery.length}</span></div>
          <div class="cp-ig-d">${p.gallery.map((_, k) => `<i class="${k ? "" : "on"}"></i>`).join("")}</div></div>`
      : p.video
      ? `<video src="${DATA.img}${p.video}.mp4" poster="${img(p.poster)}" controls playsinline preload="none"></video>`
      : `<img src="${img(p.poster)}" alt="${esc(p.title)}" loading="lazy">${p.link ? `<a class="cp-watch" href="${p.link}" target="_blank" rel="noopener">▶ Play on Instagram</a>` : ""}`;
    return `
    <article class="cp-pp" id="cpp-${id}" style="--pc:${c.color}">
      <header class="cp-pp-h">
        <span class="cp-pp-n">${String(n).padStart(2, "0")}<small>/${String(total).padStart(2, "0")}</small></span>
        <div><span class="cp-pp-c">${esc(c.name)} · ${esc(p.format)} · ${esc(p.date)}</span><h4>${esc(p.title)}</h4>${p.who ? `<p class="cp-pp-who">${esc(p.who)}</p>` : ""}</div>
      </header>
      <div class="cp-pp-g">
        <div class="cp-pp-l">
          ${p.gallery ? video : `<div class="cp-phone"><div class="cp-screen">${video}</div></div>`}
          <div class="cp-pp-res">
            ${p.stats.length ? p.stats.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("") : `<div class="cp-wide"><span>Result</span><b class="cp-sm">Final cut</b></div>`}
            ${p.link ? `<a class="cp-live" href="${p.link}" target="_blank" rel="noopener">Watch on Instagram ↗</a>` : ""}
          </div>
        </div>
        <div class="cp-pp-r">
          <section class="cp-blk"><div class="cp-label">The idea</div>
            <p class="cp-hook"><span>Hook</span>${esc(p.hook)}</p>
            <p>${esc(p.concept)}</p>
            <div class="cp-label">Why it works</div><p>${esc(p.why)}</p>
            <ol class="cp-chain"><li><span>This piece</span>${esc(p.target)}</li><li><span>Its campaign</span>${esc(c.goal)}</li><li><span>The strategy</span>${esc(c.serves)}</li></ol>
          </section>
          <section class="cp-blk cp-shoot"><div class="cp-label">How it's shot</div>
            <div class="cp-shoot-g"><div class="cp-plan">${plan(p.shoot.kind, c.color)}</div>
            <dl>${p.shoot.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
          </section>
          <section class="cp-blk"><div class="cp-label">Script</div>
            <div class="cp-sheet">
              <div class="cp-row cp-row-h"><span>${p.cols[0]}</span><span>${p.cols[1]}</span><span>${p.cols[2]}</span></div>
              ${p.script.map(([t, a, b]) => `<div class="cp-row"><span>${esc(t)}</span><span${p.rtl ? ' dir="rtl" lang="ar"' : ""}>${esc(a)}</span><span>${esc(b)}</span></div>`).join("")}
            </div>
          </section>
          <section class="cp-blk"><div class="cp-label">Look & feel</div>
            <div class="cp-strip">${p.frames.map(([src, cap]) => `<figure><img src="${img(src)}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>
            <div class="cp-look"><div class="cp-pal">${p.palette.map((h) => `<i style="background:${h}" title="${h}"></i>`).join("")}</div><div class="cp-words">${p.mood.map((w) => `<em>${esc(w)}</em>`).join("")}</div></div>
            ${p.refs && p.refs.length ? `<div class="cp-refs"><span class="cp-label">References</span>${p.refs.map((l) => `<a href="${l.u}" target="_blank" rel="noopener">${esc(l.t)} ↗</a>`).join("")}</div>` : ""}
          </section>
        </div>
      </div>
    </article>`;
  }

  function calendar() {
    const legend = `<div class="cp-legend">${DATA.campaigns.map((c) => `<span style="--c:${c.color}">${c.name}</span>`).join("")}</div>`;
    if (DATA.week) {
      const W = DATA.week;
      return `<div class="cp-cal"><div class="cp-cal-t">${esc(W.label)}</div>
        <div class="cp-week">${W.days.map(([d, n]) => `<div class="cp-wday${W.posts[n] ? " has" : ""}"><span>${d}</span><b>${n}</b>${(W.posts[n] || []).map(chip).join("")}${n === W.shoot ? `<i class="cp-story">Shoot day</i>` : ""}</div>`).join("")}</div>
        ${W.more && W.more.length ? `<div class="cp-more"><span class="cp-label">Also from the same shoot</span>${W.more.map(chip).join("")}</div>` : ""}${legend}</div>`;
    }
    const T = DATA.timeline;
    return `<div class="cp-cal"><div class="cp-cal-t">${esc(T.label)}</div>
      <div class="cp-tl">${T.items.map(([d, ids]) => `<div class="cp-tl-i"><b>${esc(d)}</b><div>${ids.map(chip).join("")}</div></div>`).join("")}</div>${legend}</div>`;
  }

  function mount(i) {
    DATA = CASES[i];
    const total = DATA.order.length;
    root.innerHTML = `
  <div class="cp-head wrap">
    <div class="cp-eyebrow"><span>Case study</span><i></i><span>${esc(DATA.client)}</span><i></i><span>${esc(DATA.period)}</span></div>
    <h2 class="cp-title">From a brief<br>to <em>the feed.</em></h2>
    <div class="cp-cases" role="tablist">${CASES.map((c, k) => `<button role="tab" data-case="${k}" class="${c === DATA ? "on" : ""}"><span>0${k + 1}</span>${esc(c.tab)}</button>`).join("")}</div>
    <p class="cp-lead">${esc(DATA.lead)}</p>
  </div>
  <div class="cp-body wrap">
    <nav class="cp-rail" aria-label="Process steps">${CH.map(([id, n], k) => `<a href="#cp-${id}" data-ch="${id}"><b>${String(k + 1).padStart(2, "0")}</b><span>${n}</span></a>`).join("")}</nav>
    <div class="cp-flow">
      <section class="cp-ch" id="cp-brief" data-ch="brief">
        ${hd(1, "The brief", "Before anything else, I get clear on what the client actually needs.")}
        <div class="cp-brief">
          <div class="cp-said"><div class="cp-label">The ask</div>${DATA.brief.ask.map((q, k) => `<blockquote style="--r:${[-2, 1.5, -1, 2][k]}deg">${esc(q)}</blockquote>`).join("")}</div>
          <div class="cp-notes"><div class="cp-label">What I wrote down</div><dl>${DATA.brief.notes.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
        </div>
      </section>
      <section class="cp-ch" id="cp-strategy" data-ch="strategy">
        ${hd(2, "Strategy", "One line the whole team can repeat, and the thinking behind it.")}
        <div class="cp-strat">
          <p class="cp-big">${esc(DATA.strategy.line[0])} <em>${esc(DATA.strategy.line[1])}</em></p>
          <p class="cp-why">${esc(DATA.strategy.why)}</p>
          <div class="cp-pillars">${DATA.strategy.pillars.map(([n, d], k) => `<div style="--c:${DATA.campaigns[k].color}"><span>Pillar ${k + 1}</span><h4>${n}</h4><p>${d}</p></div>`).join("")}</div>
          <div class="cp-channels"><span class="cp-label">Where it lives</span>${DATA.strategy.channels.map((c) => `<i>${c}</i>`).join("")}</div>
        </div>
      </section>
      <section class="cp-ch" id="cp-campaigns" data-ch="campaigns">
        ${hd(3, "Campaigns", "Each pillar becomes a campaign with its own job and its own pieces.")}
        <div class="cp-camps">${DATA.campaigns.map((c, k) => { const ids = DATA.order.filter((id) => DATA.pieces[id].c === c.id); return `
          <div class="cp-camp" style="--c:${c.color}">
            <span class="cp-camp-n">0${k + 1} · ${c.tag}</span>
            <h4>${c.name}</h4>
            <p>${esc(c.goal)}</p>
            <span class="cp-camp-k">Measured by · ${esc(c.job)}</span>
            <span class="cp-camp-w">${esc(c.when)} · ${ids.length} piece${ids.length > 1 ? "s" : ""}</span>
            <div class="cp-camp-p">${ids.map((id) => `<button data-go="${id}">${esc(DATA.pieces[id].title)} →</button>`).join("")}</div>
          </div>`; }).join("")}</div>
      </section>
      <section class="cp-ch" id="cp-calendar" data-ch="calendar">
        ${hd(4, "Content calendar", DATA.calNote)}
        ${calendar()}
      </section>
      <section class="cp-ch" id="cp-pieces" data-ch="pieces">
        ${hd(5, "The pieces", "Every piece, one by one: the video, the idea, how it was shot, the script and how it did.")}
        <div class="cp-pps">${DATA.order.map((id, k) => (k === 0 || DATA.pieces[DATA.order[k - 1]].c !== DATA.pieces[id].c ? `<div class="cp-pp-sep" style="--c:${camp(DATA.pieces[id].c).color}">${esc(camp(DATA.pieces[id].c).name)}</div>` : "") + pieceBlock(id, k + 1, total)).join("")}</div>
      </section>
      <section class="cp-ch" id="cp-results" data-ch="results">
        ${hd(6, "Results", "Everything that went live, side by side. Tap one to jump to it.")}
        <div class="cp-board2">${DATA.order.map((id) => { const p = DATA.pieces[id], c = camp(p.c); const likes = (p.stats.find((s) => s[0] === "Likes") || [])[1];
          return `<button class="cp-tile" data-go="${id}" style="--c:${c.color}"><img src="${img(p.poster)}" alt="" loading="lazy"><span class="cp-tile-t">${esc(p.title)}</span><span class="cp-tile-m">${likes ? `<b>${likes}</b> likes` : "Final cut"} · ${esc(p.date)}</span></button>`; }).join("")}</div>
      </section>
    </div>
  </div>`;
    wire();
  }

  let links = [];
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.dataset.ch === en.target.dataset.ch));
  }), { rootMargin: "-40% 0px -55% 0px" });
  function igSetup(el) {
    const t = el.querySelector(".cp-ig-t"), n = t.children.length, dots = [...el.querySelectorAll(".cp-ig-d i")], c = el.querySelector(".cp-ig-c");
    let i = 0, x0 = null, dx = 0;
    const go = (k) => { i = Math.max(0, Math.min(n - 1, k)); t.style.transition = ""; t.style.transform = `translateX(${-i * 100}%)`;
      dots.forEach((d, j) => d.classList.toggle("on", j === i)); c.textContent = `${i + 1}/${n}`;
      [...t.children].forEach((m, j) => { if (m.tagName === "VIDEO") { if (j === i) m.play().catch(() => {}); else m.pause(); } });
      el.querySelector(".cp-ig-p").hidden = i === 0; el.querySelector(".cp-ig-n").hidden = i === n - 1; };
    el.querySelector(".cp-ig-p").onclick = () => go(i - 1);
    el.querySelector(".cp-ig-n").onclick = () => go(i + 1);
    dots.forEach((d, j) => (d.onclick = () => go(j)));
    const m = el.querySelector(".cp-ig-m");
    m.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; x0 = e.clientX; dx = 0; t.style.transition = "none"; m.setPointerCapture(e.pointerId); });
    m.addEventListener("pointermove", (e) => { if (x0 === null) return; dx = e.clientX - x0; t.style.transform = `translateX(calc(${-i * 100}% + ${dx}px))`; });
    const end = () => { if (x0 === null) return; x0 = null; const w = m.clientWidth; go(dx < -w * 0.18 ? i + 1 : dx > w * 0.18 ? i - 1 : i); };
    m.addEventListener("pointerup", end); m.addEventListener("pointercancel", end);
    go(0);
  }
  function wire() {
    root.querySelectorAll("[data-ig]").forEach(igSetup);
    io.disconnect(); links = [...root.querySelectorAll(".cp-rail a")];
    root.querySelectorAll(".cp-ch").forEach((s) => io.observe(s));
    links.forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); $("#cp-" + a.dataset.ch).scrollIntoView({ behavior: "smooth", block: "start" }); }));
  }
  root.addEventListener("click", (e) => {
    const cs = e.target.closest("[data-case]");
    if (cs) { mount(+cs.dataset.case); root.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    const go = e.target.closest("[data-go]");
    if (go) { const el = $("#cpp-" + go.dataset.go); if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.remove("cp-flash"); void el.offsetWidth; el.classList.add("cp-flash"); } }
  });
  // Only one video plays at a time.
  root.addEventListener("play", (e) => { if (!e.target.controls) return; root.querySelectorAll("video[controls]").forEach((v) => { if (v !== e.target) v.pause(); }); }, true);
  mount(0);
})();
