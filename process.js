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

  /* ============ CASE 3: Evergold Performance ============ */
  const EPAL = ["#0D0D0D", "#D8B677", "#4AA3DF", "#F2F2F2"];
  const CAGE = (extra) => ({ kind: "cage", rows: [["Camera", "One main camera, front-on at eye level."], ["Lighting", "One key light from the right, at 45° to the speaker. The cage behind falls off into shadow."], ["Set", "The octagon cage at UFC Gym One Kattameya. Every talking head uses the same backdrop, so the series reads as one brand."], ["Framing", "Seated, framed from the waist up with the hands in shot."], ["Wardrobe", "The black Evergold sweatshirt with the logo on the chest, and the clinic lanyard."]].concat(extra) });
  const EVERGOLD = {
    tab: "Evergold Performance",
    lead: "Evergold is a sports physiotherapy and performance clinic, built by athletes for athletes. The brief was to make people trust the people behind it. So the brand is introduced first, then its founder, then each partner one by one. After that, the work and the expertise speak for themselves.",
    calNote: "Nine posts over eight weeks: the launch film and the founder, one partner a week, then the athlete film and the expert talks. Tap a piece to jump to it.",
    client: "Evergold Performance Optimization", img: "projects/evergold/", ext: ".jpg",
    period: "Brand launch · Feb–Mar 2026",
    ig: ["evergoldperformance1", "Agouza · UFC Gym One Kattameya"],
    files: { intro: "p-intro", hayat: "p-hayat", salma: "p-salma", farid: "p-farid", menna: "p-menna", jana: "p-jana", pain: "p-pain", sidelined: "p-sidelined" },
    brief: {
      ask: [
        "Build a strong bond with clients: Evergold should feel like it belongs to every client, not only its founders.",
        "Introduce the team, documentary style: the founder and the doctors, each with their speciality and their passion.",
        "Show real athletes in real sessions, with creative angles on the exercises, the equipment and the therapist working with them.",
        "Talking heads on the services and the doctors' experience: educational, never boring."
      ],
      notes: [
        ["The story", "From a student's idea to Evergold: founded in 2020, now partnered with doctors in a new branch inside UFC Gym One Kattameya."],
        ["Locations", "Agouza, and UFC Gym One Kattameya."],
        ["Pieces planned", "The founder's story, meet the doctors, real results, one exercise explained, and a bank of clinic B-roll to reuse for months."],
        ["Tone", "Honest, no hype. Everyday clients are as welcome as athletes, and people relate to them more."],
        ["References", "A documentary reel for the founder's story, three athlete films and two talking-head reels."]
      ]
    },
    strategy: {
      line: ["By athletes,", "built for athletes."],
      why: "People don't trust a clinic, they trust the people in it. So before selling anything, the account introduces the brand, the founder and every partner, each one an athlete or someone who lives the athlete's comeback. Once people know who is treating them, the athlete film and the expert talks show what those people actually do.",
      pillars: [["The Launch", "Who Evergold is, and the woman who started it."], ["The Pillars", "The partners, one at a time, each with their own story."], ["Proof & Expertise", "An athlete in the work, and the doctors on how they think."]],
      channels: ["Instagram Reels", "@evergoldperformance1", "Posts"]
    },
    campaigns: [
      { id: "launch", name: "Introducing Evergold", tag: "Brand launch", color: "#D8B677", when: "Feb 6 – Feb 13",
        goal: "Introduce the brand, then the founder's story behind it.", job: "Reach, likes and follows for a new account",
        serves: "Opens the strategy: a place by athletes starts with its people and its why." },
      { id: "pillars", name: "The Pillars of Evergold", tag: "Meet the team", color: "#7FB6EE", when: "Feb 22 – Mar 9",
        goal: "Introduce each partner on their own, with what drives them.", job: "Comments and profile visits per partner",
        serves: "Carries the strategy: trust comes from the people, so each one gets their own post." },
      { id: "proof", name: "Proof & Expertise", tag: "Athletes + education", color: "#E58A6B", when: "Mar 23 – Mar 31",
        goal: "Show the work with a real athlete, then the thinking behind it.", job: "Saves, shares and DMs to book",
        serves: "Closes the loop: after meeting the people, you see what they do and why they do it." }
    ],
    timeline: { label: "Feb 6 – Mar 31, 2026", items: [["Feb 6", ["intro"]], ["Feb 13", ["hayat"]], ["Feb 22", ["salma"]], ["Feb 28", ["farid"]], ["Mar 8", ["menna"]], ["Mar 9", ["women"]], ["Mar 23", ["jana"]], ["Mar 27", ["pain"]], ["Mar 31", ["sidelined"]]] },
    order: ["intro", "hayat", "salma", "farid", "menna", "women", "jana", "pain", "sidelined"],
    pieces: {
      intro: { c: "launch", title: "Introducing Evergold", format: "Reel · brand film", date: "Feb 6",
        hook: "“Every athlete deserves to move closer to gold.”",
        concept: "The partners each say one line to camera, cut with footage of the work: an athlete training at the UFC branch, wheelchair tennis, screening days with young players, and sessions on the gym floor. It ends on what Evergold offers and where to find it.",
        why: "A brand-new account needs one film that says who, what and where before anything else.",
        target: "Reach and follows for a brand-new account.",
        shoot: CAGE([["B-roll", "An athlete at the UFC branch, wheelchair tennis on clay, screening days with kids, and the doctors coaching on the gym floor."], ["Sound", "Each partner's voice, one line after another, with music underneath."]]),
        frames: [["intro-jana", "An athlete at the UFC branch"], ["intro-wheel", "Wheelchair tennis"], ["intro-court", "Screening on court"], ["intro-band", "On the gym floor"]],
        palette: EPAL, mood: ["athletic", "proud", "many voices", "gold"],
        cols: ["Time", "On screen", "Job"],
        script: [["0:00", "Dr. Hayat, the founder, to camera", "Who started it"], ["0:03", "An athlete training at the UFC branch", "What it looks like"], ["0:09", "Dr. Salma to camera", "The partners"], ["0:13", "Wheelchair tennis and kids on court", "Who it's for: every athlete"], ["0:21", "Dr. Menna to camera", "The partners"], ["0:26", "Dr. Farid, then another partner, to camera", "The partners"], ["0:40", "Sessions on the gym floor", "The work"], ["End", "Physiotherapy · Sports rehab · Screening · Performance programs", "What's offered, and where"]],
        video: "intro", poster: "intro", link: IG("DUbMXUUDyvm"), stats: [["Likes", "238"], ["Comments", "14"], ["Posted", "Feb 6"]] },
      hayat: { c: "launch", title: "From a student dream to Evergold", who: "Dr. Hayat Mostafa · owner & founder", format: "Reel · founder story", date: "Feb 13",
        hook: "“Evergold didn't start as a clinic… it started as a student dream.”",
        concept: "The founder speaks once, calmly and honestly. Her voice carries the film while archive photos and clips do the storytelling: the athletes she started with, early sessions, team photos and today's clinic.",
        why: "It builds the bond the brief asked for. Evergold becomes a story people can be part of, not just a company.",
        target: "The most-liked post of the launch.",
        shoot: CAGE([["Eye line", "She talks to someone just beside the lens, not into it, so it feels like a conversation."], ["Archive", "Old photos and phone clips: an archer, young players, team photos, the first sessions and the Agouza clinic."], ["Overlays", "The archive drops in as a card over her, then takes over the full screen."], ["Sound", "Her voice carries the whole film."]]),
        frames: [["hayat-archer", "Archive: where it started"], ["hayat-band", "Early sessions"], ["hayat-clinic", "The Agouza clinic"], ["hayat-run", "Today"]],
        palette: ["#0D0D0D", "#EDE6D6", "#D8B677", "#4AA3DF"], mood: ["honest", "archive", "warm", "ownership"],
        refs: [L("https://www.instagram.com/reel/DQeIGB5CLpg/", "Documentary reference")],
        cols: ["Part", "Planned in the script", "On screen"],
        script: [["Hook", "“Evergold didn't start as a clinic… it started as a student dream.”", "The founder, to camera"], ["Story", "Her voice continues: early ideas, limited resources, doubts, starting from zero.", "Archive photos and clips"], ["Milestone", "From a student idea to partnering with expert doctors in a new branch.", "The clinic, the doctors at work, clients in sessions"], ["Ending", "“Evergold doesn't belong to me. It belongs to everyone who trusted us with their recovery.”", "Back to her"], ["Last line", "“This is your space.”", "End card"]],
        video: "hayat", poster: "hayat", link: IG("DUtf9B2jS0J"), stats: [["Likes", "292"], ["Comments", "23"], ["Posted", "Feb 13"]] },
      salma: { c: "pillars", title: "She didn't just study movement. She lived it.", who: "Dr. Salma Sameh · co-founder, ex-tennis player, coach", format: "Reel · meet the partners", date: "Feb 22",
        hook: "Co-founder. Physiotherapist. Ex-tennis player. Coach.",
        concept: "Dr. Salma on going from the court to the clinic: the grind, the injuries and the love of the game, and why that made her a different kind of physio. It opens through a camera viewfinder that pulls into focus.",
        why: "A former player who now treats players is the clearest proof of “by athletes, for athletes”.",
        target: "Opens the partner series with the strongest athlete story.",
        shoot: CAGE([["Opening", "A camera viewfinder overlay that pulls into focus, so the series feels documented, not posed."], ["Cutaways", "Her trophy, and a young player training at the Agouza clinic."], ["Sound", "Her voice, with light music."]]),
        frames: [["salma-cam", "Opens through the viewfinder"], ["salma", "To camera"], ["salma-trophy", "Her trophy"], ["hayat-run", "A young player training"]],
        palette: EPAL, mood: ["athlete", "earned", "focused", "documented"],
        cols: ["Beat", "On screen", "Thread"],
        script: [["1", "The viewfinder pulls into focus on her", "Co-founder. Physiotherapist. Ex-tennis player. Coach."], ["2", "Her, to camera", "On the court: the grind, the injuries, the love of the game"], ["3", "Her trophy and a player training", "What playing gave her that no textbook could"], ["4", "Back to her", "A vision built from the inside out"], ["End", "Evergold card", "By athletes, built for athletes"]],
        video: "salma", poster: "salma", link: IG("DVEo5a8FK5f"), stats: [["Likes", "51"], ["Comments", "10"], ["Posted", "Feb 22"]] },
      farid: { c: "pillars", title: "Part of the journey back to gold", who: "Dr. Farid Ahmed · co-founding partner, UFC Gym One Kattameya", format: "Reel · meet the partners", date: "Feb 28",
        hook: "“He finds joy not only in treating injuries, but in being part of the journey.”",
        concept: "Dr. Farid on why he does this: the challenges, the setbacks and everything that shapes a comeback. Cut with cinematic training footage from the UFC branch: a grip drill on a plyo box, sled work, and a kettlebell session he coaches.",
        why: "He is the face of the new UFC branch, so his post introduces the place as much as the person.",
        target: "Puts a face to the new branch.",
        shoot: CAGE([["B-roll", "Low, wide angles and slow motion on the dark gym floor, with the gym's red accents."], ["Sound", "His voice, music building under the training shots."]]),
        frames: [["farid", "To camera"], ["farid-box", "Grip drill"], ["farid-run", "Sled work"], ["farid-kb", "Coaching the session"]],
        palette: ["#0B0B0C", "#C8302E", "#D8B677", "#F2F2F2"], mood: ["cinematic", "grit", "comeback", "partner"],
        cols: ["Beat", "On screen", "Thread"],
        script: [["1", "Dr. Farid, to camera", "Co-founding partner of the UFC Gym One Kattameya branch"], ["2", "Training B-roll, slow motion", "Treating injuries is only part of it"], ["3", "He coaches a kettlebell session", "Being part of the athlete's journey back to gold"], ["4", "Back to him", "In the challenges, the setbacks, the comeback"], ["End", "Evergold card", "Your partner on the journey"]],
        video: "farid", poster: "farid", link: IG("DVT78MCjMpI"), stats: [["Likes", "149"], ["Comments", "21"], ["Posted", "Feb 28"]] },
      menna: { c: "pillars", title: "The challenge turned into purpose", who: "Dr. Menna Ayman · co-founding partner, One Kattameya branch", format: "Reel · meet the partners", date: "Mar 8",
        hook: "“Spine therapy was one of the biggest challenges early on.”",
        concept: "Dr. Menna tells it in one take: curiosity about movement, the spine cases that challenged her early on, and how that became her focus. Understanding the spine, solving complex cases, helping athletes move with confidence again.",
        why: "Giving one partner a speciality and an honest struggle makes the team feel real, not like a brochure.",
        target: "A strong partner post, and a speciality people can remember.",
        shoot: CAGE([["Cut", "One take, no cutaways: her story is told by her alone."], ["Sound", "Her voice, with light music."]]),
        frames: [["menna", "One take"], ["intro", "The same set for every partner"], ["salma", "Dr. Salma"], ["farid", "Dr. Farid"]],
        palette: ["#0D0D0D", "#9CC4E4", "#D8B677", "#F2F2F2"], mood: ["calm", "personal", "speciality", "purpose"],
        cols: ["Beat", "Thread", "Job"],
        script: [["1", "Her way into physiotherapy: curiosity for movement and recovery", "Who she is"], ["2", "Spine therapy, one of the biggest challenges early on", "The honest part"], ["3", "It became her focus and her passion", "The turn"], ["4", "Understanding the spine, solving complex cases", "Her speciality"], ["End", "Helping athletes move with confidence again", "The promise"]],
        video: "menna", poster: "menna", link: IG("DVoml6wEoSf"), stats: [["Likes", "169"], ["Comments", "20"], ["Posted", "Mar 8"]] },
      women: { c: "pillars", title: "Evergold's women", format: "Post · Women's Day", date: "Mar 9",
        hook: "“Celebrating the women who show up, grind, and push each other forward.”",
        concept: "A designed post for Women's Day: a polaroid of the women on the team, taped over a blurred, full-frame version of the same photo, with “Beyond limits. Into gold.” across the top. The caption teases women-only sessions.",
        why: "It celebrates the team and opens the next offer at the same time: women-only sessions focused on women's health.",
        target: "DMs with the word “women”.",
        shoot: { kind: "poster", rows: [["Photo", "One group photo in front of the cage, in the Evergold sweatshirts."], ["Layout", "The same photo twice: blurred as the background, sharp inside a taped polaroid."], ["Type", "A widely spaced serif line on top, a condensed serif headline below, and a typewriter caption on the polaroid."], ["Call to action", "The caption asks people to send “women” to hear about women-only sessions."]] },
        frames: [["women", "The post"], ["hayat", "Dr. Hayat"], ["salma", "Dr. Salma"], ["menna", "Dr. Menna"]],
        palette: ["#2A2A2C", "#EDEBE6", "#BFC7CF", "#0D0D0D"], mood: ["polaroid", "together", "soft", "proud"],
        cols: ["Layer", "Text", "Role"],
        script: [["Top", "BEYOND LIMITS. INTO GOLD.", "Brand line"], ["Polaroid", "Evergold's female team coming together", "Caption on the photo"], ["Headline", "Celebrating the women who show up, grind, and push each other forward.", "The message"], ["Caption", "Send us “women” to know more.", "Call to action"]],
        gallery: [["women", false]], poster: "women", link: "https://www.instagram.com/p/DVrKvlRCpQO/", stats: [["Likes", "57"], ["Comments", "2"], ["Posted", "Mar 9"]] },
      jana: { c: "proof", title: "Back on your feet. Back at your peak.", who: "Jana Waleed · karate athlete", format: "Reel · athlete film", date: "Mar 23",
        hook: "BACK ON YOUR FEET.",
        concept: "A ten-second athlete film. Jana trains at the UFC branch with Dr. Farid and Dr. Salma: split squats, a plate hold on the box, band walks. Then she pushes past the bag to her name card: “Forged for Karate Gold.”",
        why: "The brief asked for athletes as short cinematic films. This one shows the work instead of talking about it.",
        target: "A short, replayable cut that shows the work.",
        shoot: { kind: "athlete", rows: [["Camera", "Handheld, low and wide, moving with her through each exercise."], ["Location", "The UFC Gym floor: red walls, black floor, strip lights overhead."], ["Look", "Graded dark and cool, with “Beyond limits. Into gold.” small across the top."], ["Type", "A bold sans for the two lines, a serif italic for her name card."], ["Sound", "Music-led, cut on the beat."]] },
        frames: [["jana-lunge", "Back on your feet"], ["jana", "Plate hold"], ["jana-band", "Back at your peak"], ["jana-end", "Forged for Karate Gold"]],
        palette: ["#0B0B0C", "#C8302E", "#1F6FA8", "#F2F2F2"], mood: ["cinematic", "fast", "athlete", "forged"],
        refs: [L("https://www.instagram.com/p/C43efmMtw9f/", "Athlete film ref 1"), L("https://www.instagram.com/p/DQR5zVsjCCS/", "Athlete film ref 2"), L("https://www.instagram.com/p/DMnWZWoN0qs/", "Athlete film ref 3")],
        cols: ["Beat", "Picture", "Text"],
        script: [["1", "Split squats with dumbbells", "BACK ON YOUR FEET."], ["2", "Plate hold on the box", "—"], ["3", "Band walks", "BACK AT YOUR PEAK."], ["4", "Past the UFC Gym bag", "—"], ["5", "Jana at the bag", "Jana Waleed // Forged for Karate Gold."]],
        video: "jana", poster: "jana", link: IG("DWPaoOfEqHI"), stats: [["Likes", "35"], ["Comments", "4"], ["Posted", "Mar 23"]] },
      pain: { c: "proof", title: "Don't wait for pain to speak", who: "Dr. Farid Ahmed", format: "Reel · expert talk", date: "Mar 27",
        hook: "“Don't wait for pain to speak.”",
        concept: "Dr. Farid on screening: spot the problem early and build the athlete stronger, so they're back to performance before the setback.",
        why: "It turns one of the services, screening, into a simple idea anyone can act on.",
        target: "Bookings for screening.",
        shoot: CAGE([["Continuity", "The same set and framing as his partner post, so viewers already know who is talking."], ["Sound", "His voice only, music low."]]),
        frames: [["pain", "To camera"], ["farid", "Same set as his intro"], ["intro-court", "Screening on court"], ["intro-band", "Building stronger"]],
        palette: EPAL, mood: ["direct", "clear", "prevention", "expert"],
        refs: [L("https://www.instagram.com/p/DQRx2sRijjo/", "Talking-head ref 1"), L("https://www.instagram.com/p/DGd6HEQNb1Q/", "Talking-head ref 2")],
        cols: ["Beat", "Idea", "Service"],
        script: [["1", "Don't wait for pain to speak", "Hook"], ["2", "We spot it early", "Screening"], ["3", "And build you stronger", "Performance programs"], ["End", "Back to performance before the setback", "Book via DM or the link in bio"]],
        video: "pain", poster: "pain", link: IG("DWZsFpeDO1V"), stats: [["Likes", "123"], ["Comments", "9"], ["Posted", "Mar 27"]] },
      sidelined: { c: "proof", title: "We keep you playing", who: "Dr. Salma Sameh", format: "Reel · expert talk", date: "Mar 31",
        hook: "“How does our athlete's mindset shape our rehab approach?”",
        concept: "Dr. Salma answers one question on screen: why Evergold's approach isn't about stopping you. Return to sport is always the goal, and you sit out only when it's truly needed.",
        why: "It's what sets Evergold apart from rehab that just says “rest”, told by someone who has been sidelined herself.",
        target: "Explains the approach in one idea.",
        shoot: CAGE([["Title", "The question sits on screen in a serif for the opening seconds."], ["Sound", "Her voice only, music low."]]),
        frames: [["sidelined", "The question on screen"], ["salma", "Same set as her intro"], ["jana-band", "Kept in the game"], ["intro-wheel", "Every athlete"]],
        palette: EPAL, mood: ["empathy", "athlete mindset", "clear", "expert"],
        cols: ["Beat", "Idea", "Job"],
        script: [["Title", "How does our athlete's mindset shape our rehab approach?", "Question on screen"], ["1", "We've been there. We know what being sidelined means.", "Empathy"], ["2", "Our approach isn't about stopping you", "The difference"], ["3", "Return to sport is the goal; sit out only when it's truly needed", "The method"], ["End", "We keep you moving. We keep you playing.", "The promise"]],
        video: "sidelined", poster: "sidelined", link: IG("DWj5h6sEoDj"), stats: [["Likes", "18"], ["Comments", "1"], ["Posted", "Mar 31"]] }
    }
  };

  /* ============ CASE 4: MSI × Spatium SSDs ============ */
  const MSI = {
    tab: "MSI × Spatium SSDs",
    lead: "A sponsored reel for MSI's Spatium SSD range, posted on my channel as a collab with MSI Gaming Middle East. The challenge: five SSDs in one video without it turning into a spec sheet.",
    calNote: "One reel, posted as a collab so it lands on my account and MSI Gaming Middle East's at the same time.",
    client: "MSI Gaming Middle East", img: "projects/msi/", ext: ".jpg",
    period: "Sponsored reel · Sept 2026",
    ig: ["eyadzein32", "with msigaming_middleeast"],
    files: { msi: "p-msi" },
    brief: {
      ask: [
        "Present the Spatium range: S270, M450, M470 Pro, M480 Pro and M560.",
        "Help people choose the right SSD for them, not just the fastest one.",
        "Make it feel like my content, not an ad read."
      ],
      notes: [
        ["The range", "From a SATA drive for a first upgrade up to a PCIe Gen 5 workhorse."],
        ["Who watches", "Gamers, students and people who edit, each needing something different."],
        ["The risk", "Five products in a row can blur into a list of numbers."],
        ["Format", "One reel in Arabic, a collab post with MSI Gaming Middle East."]
      ]
    },
    strategy: {
      line: ["Choose", "your speed."],
      why: "Most SSD videos shout the biggest number. This one says the opposite: not every SSD is fast, and not everyone needs the fastest. That turns five products into a guide. Every viewer finds their drive, and MSI gets credit for the whole range, not only the flagship.",
      pillars: [["The Hook", "A frozen loading screen everyone has lived through."], ["The Lineup", "Five models, one pattern you can follow."], ["The Pick", "Match the drive to the person."]],
      channels: ["Instagram Reels · @eyadzein32", "Collab with @msigaming_middleeast"]
    },
    campaigns: [
      { id: "speed", name: "Choose Your Speed", tag: "Sponsored reel", color: "#E2403A", when: "Sept 16",
        goal: "Walk through five SSDs and help every viewer find theirs.", job: "Watch-through and saves",
        serves: "The whole strategy in one video: a guide to the range, not an ad for one drive." }
    ],
    timeline: { label: "September 2026", items: [["Sept 16", ["msi"]]] },
    order: ["msi"],
    pieces: {
      msi: { c: "speed", title: "Choose Your Speed", who: "Spatium S270 · M450 · M470 Pro · M480 Pro · M560", format: "Reel · sponsored", date: "Sept 16",
        hook: "مش كل SSD سريع… ومش كل واحد محتاج أسرع SSD.",
        concept: "It opens on a game stuck on the loading screen. I freeze, turn to camera and say not every SSD is fast, and not everyone needs the fastest one. A clap cuts to a dark set. Then every model follows the same pattern: who it's for, the drive in my hand, its speeds on screen, then on to the next.",
        why: "Repeating one pattern makes five products easy to follow, and the range climbs step by step, from the essential upgrade to the workhorse, so every viewer can stop at their own step.",
        target: "Saves from people who will buy one later.",
        shoot: { kind: "studio", rows: [["The frustration", "At my desk in normal room light, the game stuck loading, clicking again and again."], ["The switch", "A clap cuts hard to a completely dark background."], ["Lighting", "A strong white key light on me, and a thin blue-violet backlight to separate me from the dark set."], ["Wardrobe", "A white T-shirt, so I stand out against the dark set."], ["Product shots", "Each SSD in hand and in its box, plus B-roll of the drives, with the speeds as big type on screen."], ["Sound", "A hard sound hit on the clap, then voice-led."]] },
        frames: [["msi-stuck", "The frustration"], ["msi", "Choose your speed"], ["msi-s270", "One model at a time"], ["msi-gen5", "Speeds on screen"]],
        palette: ["#0B0B10", "#E2403A", "#F2F2F2", "#6E5BD6"], mood: ["confident", "guide", "dark set", "punchy"],
        cols: ["Model", "Line (Arabic)", "Who it's for · on screen"], rtl: true,
        script: [["Hook", "مش كل SSD سريع… ومش كل واحد محتاج أسرع SSD. أنت محتاج الـSSD المناسب ليك.", "Everyone · frozen loading screen"], ["Switch", "فخلينا نختار.", "Clap · cut to the dark set"], ["S270", "ده نقطة البداية لو انت جيمر و عايز تسرع الجهاز.", "The essential upgrade · SATA 500 / 400"], ["M450", "شغل، جامعة، gaming، مونتاج خفيف؟", "The everyday performer · PCIe Gen 4 3400 / 2400"], ["M470 Pro", "عايز أداء أقوى من غير ما تروح لأعلى فئة؟ هنا التوازن.", "The balanced choice · PCIe Gen 4 6000 / 4500"], ["M480 Pro", "لكن لو ملفاتك أكبر وشغلك أتقل… هنا ندخل فئة الأداء.", "The performance model · PCIe Gen 4 7400 / 6000"], ["M560", "ولو الجهاز ده هو شغلك… فأنت محتاج أداء يكمّل معاك، مش مجرد رقم سريع.", "The workhorse · PCIe Gen 5 10200 / 8400 · 5-year warranty"]],
        video: "msi", poster: "msi", link: IG("DdW5QyDhD2y"), stats: [["Likes", "29"], ["Comments", "2"], ["Posted", "Sept 16"]] }
    }
  };

  /* ============ CASE 5: HD Harmonic Designs (strategy & launch plan) ============ */
  const HD = {
    tab: "HD Harmonic Designs",
    planned: true,
    lead: "The launch strategy and first campaign for HD Harmonic Designs, an architecture, interiors, fit-out and project-management firm. This one is the plan: positioning, a 30-day campaign, the calendar and the content engine behind it.",
    calNote: "July, week by week: foundation, then education, then proof, then the ask. Tap a piece to jump to it.",
    client: "HD Harmonic Designs", period: "Strategy & launch campaign · July 2026",
    brief: {
      ask: [
        "Branding: logo variants, brand colours, and one look for every carousel and reel.",
        "Position the brand and reach the right audience.",
        "Build a company portfolio that shows clients the work.",
        "Content: ideas, scripts, shooting, 15–20 videos and 8 carousels a month, plus posting and tracking."
      ],
      notes: [
        ["What they have", "Decades of delivery experience: Eng. Hesham Rahmy's retail rollouts for Lulu and Carrefour, and Eng. Ahmed Diyaee's PMO and project-controls authority."],
        ["Market problem", "Premium clients need good design, but fear cost overruns, contractor gaps, delays, and beautiful concepts that fail on site."],
        ["Who it's for", "Retail chains and hospitality first, then developers, corporate fit-outs and premium residential."],
        ["Channels", "LinkedIn first for B2B, plus Instagram, TikTok and Facebook."],
        ["Avoid", "Generic “luxury design”, vague “innovative solutions”, portfolio-only aesthetics."]
      ]
    },
    strategy: {
      line: ["Design excellence,", "delivery discipline."],
      why: "Don't sell HD as another design studio. Sell it as a delivery-led design partner: creative enough to design, disciplined enough to execute. The brand owns the gap between a beautiful concept and a successful opening, and every post has to prove a business outcome, not just taste.",
      pillars: [["Constructible design", "Designs that can actually be built."], ["Cost-aware execution", "BOQs, tenders and contractor control protect quality."], ["Delivery discipline", "PMO, QA and progress reporting."], ["Proof", "Retail rollouts, case studies, leadership experience."]],
      channels: ["LinkedIn · primary", "Instagram", "TikTok", "Facebook", "Direct outreach"]
    },
    campaigns: [
      { id: "found", name: "Foundation", tag: "Week 1", color: "#C9A96E", when: "Jul 1–5",
        goal: "Launch the pages, the brand intro and the first execution-risk carousel.", job: "Profile visits and follower quality",
        serves: "Plants the promise: from concept to opening, one disciplined partner." },
      { id: "edu", name: "Problem education", tag: "Week 2", color: "#8FA2FF", when: "Jul 6–12",
        goal: "Teach why constructible design, BOQs and PMO protect a premium space.", job: "Saves and comments from target roles",
        serves: "Builds authority by naming the risks before selling the fix." },
      { id: "proof", name: "Service proof", tag: "Week 3", color: "#7FC8A9", when: "Jul 13–19",
        goal: "Show the integrated stack: design, fit-out, commercial control and delivery governance.", job: "Replies to outreach",
        serves: "Backs the promise with real experience and process." },
      { id: "conv", name: "Conversion push", tag: "Weeks 4–5", color: "#E58A6B", when: "Jul 20–31",
        goal: "Lead with the 30-minute Design Delivery Readiness Review and follow up warm replies.", job: "Reviews booked and proposal requests",
        serves: "Turns trust into qualified conversations." }
    ],
    timeline: { label: "From Concept to Opening · July 2026", items: [["Jul 1", ["intro"]], ["Jul 2", ["outreach"]], ["Jul 3", ["risks"]], ["Jul 6", ["build"]], ["Jul 9", ["reel1"]], ["Jul 13", ["proof1"]], ["Jul 15", ["stack"]], ["Jul 16", ["reel2"]], ["Jul 20", ["cta"]], ["Jul 27", ["proof2"]]] },
    order: ["intro", "outreach", "risks", "build", "reel1", "proof1", "stack", "reel2", "cta", "proof2"],
    targets: [["30 days", "3", "qualified conversations"], ["30 days", "1–2", "proposal opportunities"], ["6 months", "1–2", "signed contracts"], ["6–12 months", "3–5", "paid design or PM engagements"], ["Every month", "15–20", "Reels and TikToks"], ["Every week", "3 + 20", "LinkedIn posts + outreach messages"]],
    pieces: {
      intro: { c: "found", title: "From concept to opening", format: "Post · brand intro", channel: "LinkedIn", date: "Jul 1",
        hook: "From concept to opening, one disciplined partner.",
        concept: "The launch post: who HD is, what it does, and the one promise that ties it together: architecture, interiors, fit-out and PMO under one roof.",
        why: "Everything after it is proof of this one sentence.", target: "Profile visits from the right roles." },
      outreach: { c: "found", title: "A readiness review, not a pitch", format: "Message · direct outreach", channel: "LinkedIn DMs", date: "Jul 2",
        hook: "Would a 30-minute readiness review be useful for your next project?",
        concept: "Targeted messages to retail, hospitality and developer decision makers, 20 a week, offering a focused review instead of a generic sales pitch.",
        why: "B2B clients answer an offer that solves their next problem, not a company introduction.", target: "Replies from target accounts.",
        cols: ["#", "Message", "Job"], script: [["1", "We help premium retail and hospitality teams reduce the gap between design intent, tender documents and site delivery.", "The problem we solve"], ["2", "Would a 30-minute readiness review be useful for your next project?", "A small, easy yes"]] },
      risks: { c: "found", title: "5 execution risks before tender", format: "Carousel · education", channel: "LinkedIn + Instagram", date: "Jul 3",
        hook: "5 execution risks that turn premium designs into expensive site problems, and how to prevent them before tender.",
        concept: "The first hook of the campaign: five risks, one per slide, each with how HD prevents it, paired with photos from past projects.",
        why: "It shows expertise by naming the client's fear before HD offers anything.", target: "Saves and shares." },
      build: { c: "edu", title: "Why constructible design saves money", format: "Post · founder insight", channel: "LinkedIn", date: "Jul 6",
        hook: "Design is not complete until it can be delivered.",
        concept: "A founder post on constructibility: shop drawings, MEP coordination and site supervision, and what they protect.",
        why: "Puts the leadership's experience in front, in their own voice.", target: "Comments from target roles." },
      reel1: { c: "edu", title: "The detail that saves the site", format: "Reel · process clip", channel: "Instagram, TikTok, Facebook", date: "Jul 9",
        hook: "One detail on the drawing, one problem avoided on site.",
        concept: "A short process reel: an annotated detail crop from a real project and the problem it prevented, with a talking head over project B-roll.",
        why: "Turns technical discipline into something people can see.", target: "Reach on Reels and TikTok." },
      proof1: { c: "proof", title: "Retail rollout credibility", format: "Case proof · carousel", channel: "LinkedIn + Instagram", date: "Jul 13",
        hook: "70+ Carrefour Express stores. 15 hypermarkets.",
        concept: "The first proof asset: the retail rollout experience behind HD's leadership, told as challenge, process and result.",
        why: "Retail chains are the first target, and this is the proof they care about.", target: "Replies from retail decision makers." },
      stack: { c: "proof", title: "Design + fit-out + PMO under one roof", format: "Post · service stack", channel: "LinkedIn", date: "Jul 15",
        hook: "Four services, one accountable partner.",
        concept: "A simple diagram of the integrated stack: design, fit-out, commercial control and delivery governance, and how a project moves through it.",
        why: "Makes the offer easy to understand and easy to forward internally.", target: "Shares inside client teams." },
      reel2: { c: "proof", title: "Design is not complete until delivered", format: "Reel · storytelling", channel: "Instagram, TikTok, Facebook", date: "Jul 16",
        hook: "Design is not complete until it can be delivered.",
        concept: "A talking-head reel with project B-roll: the hardest project, the lesson, and the design decision that saved it.",
        why: "Stories make the delivery promise memorable.", target: "Watch time and follows." },
      cta: { c: "conv", title: "Book a Design Delivery Readiness Review", format: "Post · call to action", channel: "LinkedIn + stories", date: "Jul 20",
        hook: "30 minutes to find the execution risks before they cost you.",
        concept: "The direct ask: book a 30-minute review that spots execution risks before design, tendering or fit-out starts, retargeted to followers through stories.",
        why: "After three weeks of proof, the ask feels earned.", target: "Reviews booked." },
      proof2: { c: "conv", title: "Project controls and PMO authority", format: "Case proof · carousel", channel: "LinkedIn + Instagram", date: "Jul 27",
        hook: "3,000+ project managers trained. 6,000 training hours.",
        concept: "The second proof asset: the PMO and project-controls experience behind HD, and what it catches before site work starts.",
        why: "Developers buy governance; this speaks directly to them.", target: "Proposal requests from developers." }
    }
  };

  /* ============ CASE 6: Paragon Next Gen internship ============ */
  const NEXTGEN = {
    tab: "Paragon Next Gen interns",
    lead: "Paragon's Next Gen internship: two weeks, every department, then one choice. I helped build the program and turned it into a three-part series, told like a story with a cliffhanger at the end of every part.",
    calNote: "One part per stage of the program: before day one, after the rotation week, and after the final week. Tap a piece to jump to it.",
    client: "Paragon Developments · People & Culture", img: "projects/interns/", ext: ".jpg",
    period: "Employer-branding series · 3 parts",
    files: { ep1: "p-ep1", ep2: "p-ep2", ep3: "p-ep3" },
    brief: {
      ask: [
        "The interns arrive tomorrow: cover the whole program in content.",
        "Show Paragon's culture and every department, and attract future interns and talent.",
        "Keep it authentic and fun, not a corporate recap.",
        "Run Marketing's rotation day so interns actually want to choose Marketing."
      ],
      notes: [
        ["The program", "Week one: an orientation day in every department. Week two: each intern picks one department and works on real tasks there."],
        ["Real tasks", "Engineering drew real drawings, Marketing built a campaign and content, People & Culture screened CVs, Sales learned to sell, Finance learned the numbers."],
        ["People & Culture day", "Culture mapping, a spaghetti tower with hidden roles, the moonwalking-bear awareness test, and a case study where interns interview two role-played candidates."],
        ["Marketing day", "Guess-the-role game, a build-a-campaign competition, a behind-the-scenes tour and a 30-second reel challenge."],
        ["Content pillars", "Intern reactions, department culture, behind the scenes, people of Paragon."]
      ]
    },
    strategy: {
      line: ["Two weeks,", "told like a series."],
      why: "An internship recap is something people scroll past. So the program is told as a three-part story: a relatable panic to open, a week of rotations that ends on a cliffhanger, and a final part that loops back to the start. Each part ends by asking you to watch the next, and the interns' own voices carry the proof.",
      pillars: [["The Setup", "Why every intern sees every department."], ["The Rotation", "A week of real tasks, ending on a question."], ["The Choice", "Who picked what, and what they took away."]],
      channels: ["Instagram Reels", "TikTok", "Paragon's employer brand"]
    },
    campaigns: [
      { id: "series", name: "Next Gen: the series", tag: "Employer branding", color: "#6FB7A8", when: "Across the program",
        goal: "Turn a two-week internship into a story people follow to the end.", job: "Watch-through and part-to-part follow",
        serves: "The whole strategy: three parts, each ending on a reason to watch the next." }
    ],
    timeline: { label: "Before day 1 → end of week 2", items: [["Before day 1", ["ep1"]], ["End of week 1", ["ep2"]], ["End of week 2", ["ep3"]]] },
    order: ["ep1", "ep2", "ep3"],
    pieces: {
      ep1: { c: "series", title: "The interns are coming tomorrow", format: "Reel · part 1", date: "Before day 1",
        hook: "“Eyad, Eyad, the interns are coming tomorrow. Is the content plan ready? There's no time.”",
        concept: "Someone from People & Culture rushes to my desk: the interns arrive tomorrow and there's no plan. Black-and-white panic, a POV walk through the office, then the plan takes shape: interns from different majors, an orientation in every department. A finger snap asks the real question, why they all go through every department, and Mostafa answers it.",
        why: "Opening on a relatable panic turns an HR program into a story, and the question sets up the rest of the series.",
        target: "Gets people to follow the series from part 1.",
        shoot: { kind: "handheld", rows: [["Scene 1", "Two-shot at my desk: someone from People & Culture walks in with the news."], ["Scene 2", "Black and white, hands on my head."], ["Scene 3", "POV: I walk the office toward the camera, “what do I do, what do I do”."], ["Scene 4–5", "Me writing the plan, then a low angle and a finger snap for the question."], ["Scene 6", "Mostafa, seated on the orange sofa, explains why interns rotate through every department."], ["Out", "The first orientation in the meeting room."]] },
        frames: [["ep1", "The news"], ["i1-bw", "Black-and-white panic"], ["i1-pov", "POV walk"], ["i1-mostafa", "Mostafa explains"]],
        palette: ["#1B1B1E", "#E9E6E1", "#D9773A", "#6FB7A8"], mood: ["relatable", "panic", "funny", "setup"],
        cols: ["Scene", "Picture", "Voice-over (as scripted)"],
        script: [["1", "People & Culture comes to my desk", "Eyad Eyad, fy interns gayen bokra, gahez el content plan? Mafesh w2t"], ["2", "Hands on my head, black and white", "—"], ["3", "POV walk through the office", "A3ml eh, a3ml eh"], ["4", "Interns footage", "Interns, bydrso t5asosat mo5tlfa, hyt3mlhom orientation le kol department"], ["5", "Low angle, finger snap", "Tb leh kolhom hy3do 3la kol department?"], ["6", "Mostafa answers", "Why every intern sees every department"]],
        video: "ep1", poster: "ep1", stats: [] },
      ep2: { c: "series", title: "Let me tell you how we got here", format: "Reel · part 2", date: "End of week 1",
        hook: "“Let me tell you how we got here.”",
        concept: "The first week, fast: sessions in every department, then real tasks. Engineering drew real drawings, Marketing built a campaign, People & Culture screened CVs, Sales learned to sell, Finance learned the hard part. It ends with each intern walking off to the department they chose, and a cliffhanger: “Guess where you're going? Wait for part 3.”",
        why: "Real tasks are the proof that this isn't a tour, and ending on the choice makes part 3 a must-watch.",
        target: "Carries viewers from part 1 to part 3.",
        shoot: { kind: "handheld", rows: [["Sessions", "Handheld wide shots in the meeting rooms while each department presents."], ["Tasks", "Close shots of interns working, matched to each line of the voice-over."], ["Me", "Selfie-style talking to camera between the sessions."], ["Interviews", "A word from each intern."], ["The hook", "Each intern walking off to their chosen department."]] },
        frames: [["ep2", "Orientation sessions"], ["i2-session", "Departments present"], ["i2-present", "Real tasks"], ["i2-wall", "Paragon"]],
        palette: ["#F2F0EC", "#2F3A2F", "#6FB7A8", "#D9773A"], mood: ["fast", "busy", "real tasks", "cliffhanger"],
        cols: ["Scene", "Picture", "Voice-over (as scripted)"],
        script: [["1", "Interns eating, arguing, anything unexpected", "T3ala 2a2olk ehna wslna le henna ezay"], ["2", "Footage of the sessions", "B3d ma 3ado 3la kol department w et3almo kteer 3n kol magal"], ["3", "Tasks in each department", "Engineering rasamo rasm handasy, marketing 3amalo campaign w content, people and culture 3amlo cv screening, sales 3erfo ybe3o, finance… w fhmo ahm 7aga: communication"], ["4", "Interviews", "A word from each intern"], ["5", "Each one walks to their chosen department", "Estno ento rayhen feen, wait for part 3"]],
        video: "ep2", poster: "ep2", stats: [] },
      ep3: { c: "series", title: "And that's the program", format: "Reel · part 3", date: "End of week 2",
        hook: "“After seeing every department, each one had a hard choice to make.”",
        concept: "The second week: each intern picks a department, gets real tasks from that team, and settles into Paragon's way of working. Short interviews with questions on screen, then the certificates on the last day. The ending loops straight back to the opening scene of part 1: here we go again.",
        why: "The interns' own words close the story, and the loop ending makes the series rewatchable.",
        target: "Testimonials that attract the next round of interns.",
        shoot: { kind: "handheld", rows: [["Me", "At my desk, telling the story to camera."], ["Interviews", "Seated in the Rawda meeting room, one question at a time on screen: expectations, the journey, what they learned, first-day impressions."], ["Tasks", "Interns working with their chosen teams."], ["Certificates", "Each intern holding their certificate, with one or two sentences."], ["The loop", "Ends on part 1's opening scene: someone from People & Culture walks in again."]] },
        frames: [["i3-talk", "Telling the story"], ["i3-int1", "Interviews"], ["i3-tasks", "Working with their team"], ["ep3", "Certificate day"]],
        palette: ["#F2F0EC", "#1B1B1E", "#6FB7A8", "#C9A96E"], mood: ["honest", "proud", "testimonial", "loop"],
        cols: ["Scene", "Picture", "Voice-over (as scripted)"],
        script: [["1", "At my desk", "B3d ma shafo kol el departments… kol wahed kan lazem y3ml e5tyar s3b: y5taro 3ayzen ykmlo fy anhy department"], ["2", "Working on tasks", "El tasks bd2t ttwaz3 3la kol wa7ed mn el department el e5tarha w bd2 el gd"], ["3", "Interviews, question on screen", "What have you learned? What was your first day like?"], ["4", "Interns footage", "Youm wra el tany byt3lmo aktr w bynbsto fy el environment bta3 Paragon"], ["5", "Certificates, one or two sentences each", "L7d a5er youm a5ado el certificates"], ["6", "Loop to part 1, scene 1", "W kda yb2a el program 5eles… here we go again"]],
        video: "ep3", poster: "ep3", stats: [] }
    }
  };

  /* ============ CASE 7: Zata olive oil ============ */
  const ZLIGHT = "Key light at 45° from the right, white, 5600K. On the left, a warm light at about 2600K aimed more at the wall than the speaker: it makes the warm glow behind and outlines the person.";
  const ZCAM_C = "a moving camera for the hands and details";
  const ZBT = (extra) => ({ kind: "zt", cams: "abc", rows: [["Cameras", "Three: the main camera front-on, a side camera on the left close to him for the upper body only, and " + ZCAM_C + "."], ["Lighting", ZLIGHT], ["Set", "The teal sofa against a plain wall, the same for every episode. The black-and-white cold open is cut from the other angles."]].concat(extra) });
  const ZBT2 = (extra) => ({ kind: "zt", cams: "ac", rows: [["Cameras", "Two: the main camera front-on and " + ZCAM_C + ". No side camera on these two."], ["Lighting", ZLIGHT], ["Set", "The same sofa and wall as episodes 1 to 4."]].concat(extra) });
  const Z101 = (extra) => ({ kind: "zt", cams: "a", tubes: ["#4F7BFF", "#E85CC8"], rows: [["Camera", "One main camera, front-on, on the speaker's face only."], ["Lighting", ZLIGHT], ["Wall", "Two tubes behind him, one blue and one pink, mixing into the purple on the wall."], ["Graphics", "Cards on screen for every point, so it works on mute."]].concat(extra) });
  const ZMF = (extra) => ({ kind: "zt", cams: "a", asker: true, tubes: ["#E85CC8"], rows: [["Camera", "One main camera, front-on."], ["Lighting", ZLIGHT], ["Wall", "A pink tube washing the wall behind him."], ["The asker", "Someone stands behind the camera and reads him the myth, so he answers a person, not the lens."], ["The myth", "Opens in black and white on a quote card marked “Myth?”, then cuts to colour for “The fact”."]].concat(extra) });
  const ZATA = {
    tab: "Zata olive oil",
    lead: "Zata is an Egyptian olive-oil brand from its founders' own story. I shot and edited four content series for it: a documentary series about the people behind the brand, a founder's origin story, and two education formats that make olive oil simple.",
    calNote: "Four formats running side by side: story, origin, education, myth-busting. Tap a piece to jump to it.",
    client: "Zata", img: "projects/zata/", ext: ".jpg",
    period: "Brand content · 4 series, 15 pieces",
    files: { z1: "p-z1", z2: "p-z2", z3: "p-z3", z4: "p-z4", z5: "p-z5", z6: "p-z6", z7: "p-z7", z8: "p-z8", z9: "p-z9", z10: "p-z10", z11: "p-z11", z12: "p-z12", z13: "p-z13", z14: "p-z14", z15: "p-z15" },
    brief: {
      ask: [
        "Introduce Zata and the people behind it.",
        "Explain why good olive oil costs more, and why that's worth it.",
        "Make olive oil simple: what to buy, how to tell, what's a myth.",
        "Build trust before asking anyone to order."
      ],
      notes: [
        ["The people", "Mohamed Medhat, the founder; Ahmed Hegazy, co-founder; Ahmed Shaaban, business advisor."],
        ["The problem", "Every brand promises quality, cheap oil sits next to good oil on the shelf, and buyers can't tell the difference."],
        ["Two styles", "Testimonials that feel like a documentary, and educational videos that are fun but professional."],
        ["The look", "Cinematic but bright: faces lit and detailed, a warm glow behind them, every angle graded to match."]
      ]
    },
    strategy: {
      line: ["Know who made it,", "know what you're buying."],
      why: "Olive oil is bought on trust, and trust needs two things: people you believe and knowledge you can check. So Zata gets two kinds of content. The story series let you meet the founders and hear why they started. The education series teach you to tell good oil from bad, so the price makes sense before anyone mentions it.",
      pillars: [["Behind the Taste", "The people, one episode each."], ["Olive Oil 101", "One question, answered in under a minute."], ["The Zata Story", "How it started."], ["Myth or Fact", "Five myths, five facts."]],
      channels: ["Instagram Reels", "TikTok", "Zata's website"]
    },
    campaigns: [
      { id: "btt", name: "Behind the Taste", tag: "Documentary series", color: "#F2B880", when: "6 episodes",
        goal: "Introduce the people behind Zata, one theme per episode.", job: "Watch time and follows",
        serves: "The trust half: you meet the founders before you meet the product." },
      { id: "story", name: "The Zata Story", tag: "Origin", color: "#D454C8", when: "1 film",
        goal: "Tell how four friends turned weekend talks into a brand.", job: "Shares and saves",
        serves: "Gives the brand a beginning people can repeat." },
      { id: "o101", name: "Olive Oil 101", tag: "Education", color: "#9C8CF0", when: "3 pieces",
        goal: "Answer one buying question in under a minute.", job: "Saves, and orders from the website",
        serves: "The knowledge half: the price makes sense once you know what goes into it." },
      { id: "myth", name: "Myth or Fact", tag: "Education series", color: "#C77DF0", when: "5 episodes",
        goal: "Take one thing people believe about olive oil and correct it.", job: "Comments and shares",
        serves: "Turns common mistakes into reasons to trust the expert." }
    ],
    timeline: { label: "Four series", items: [["Behind the Taste", ["z1", "z2", "z3", "z4", "z9", "z15"]], ["The Zata Story", ["z8"]], ["Olive Oil 101", ["z5", "z6", "z7"]], ["Myth or Fact", ["z10", "z11", "z12", "z13", "z14"]]] },
    order: ["z1", "z2", "z3", "z4", "z9", "z15", "z8", "z5", "z6", "z7", "z10", "z11", "z12", "z13", "z14"],
    pieces: {
      z1: { c: "btt", title: "Ep.1 · The Founder", who: "Mohamed Medhat · founder", format: "Reel · documentary", date: "Ep.1",
        hook: "ومش أغلى من الرخيص",
        concept: "The series opens with the founder: why he started Zata, and the promise that good olive oil doesn't have to cost more than the cheap kind.",
        why: "The founder opens the series, so the why comes from the person who started it.", target: "Sets up the series.",
        shoot: ZBT([["Cold open", "Black and white from the side angle, then “An Original Story from Zata” and the episode card."], ["Sound", "His voice, Arabic subtitles burned in, light music."]]),
        frames: [["z1", "Cold open, episode card"], ["z-pour", "The wide"], ["z-bw", "The close angle"], ["z-pan", "Product B-roll"]],
        palette: ["#F2E2CC", "#5E9C94", "#2A2A2A", "#F2B880"], mood: ["warm", "honest", "documentary", "bright"],
        cols: ["Beat", "On screen", "Job"],
        script: [["1", "Black-and-white side angle, “An Original Story from Zata”", "Cold open"], ["2", "Behind the Taste · Ep.1 The Founder", "Series card"], ["3", "Interview, front and side angles", "Why he started Zata"], ["4", "Product B-roll", "The oil itself"], ["End", "Zata card", "Brand sign-off"]],
        video: "z1", poster: "z1", stats: [] },
      z2: { c: "btt", title: "Ep.2 · The Gap", who: "Mohamed Medhat · founder", format: "Reel · documentary", date: "Ep.2",
        hook: "مش سهل إنك تنزل…",
        concept: "The gap in the market: what was missing on the shelf, and why knowing things like an oil's acidity matters.",
        why: "Names the problem Zata exists to solve, in the founder's words.", target: "Makes the problem clear.",
        shoot: ZBT([["B-roll", "A styled kitchen shot of the bottle."], ["Sound", "His voice, Arabic subtitles burned in."]]),
        frames: [["z2", "Cold open, episode card"], ["z-kitchen", "Medium shot"], ["z-pour", "The wide"], ["z-pan", "Product B-roll"]],
        palette: ["#F2E2CC", "#5E9C94", "#2A2A2A", "#F2B880"], mood: ["warm", "clear", "problem", "documentary"],
        cols: ["Beat", "On screen", "Job"],
        script: [["1", "Black-and-white cold open", "Hook"], ["2", "Behind the Taste · Ep.2 The Gap", "Series card"], ["3", "Interview: what was missing, why acidity matters", "The gap"], ["4", "Kitchen B-roll of the bottle", "The answer"], ["End", "Zata card", "Sign-off"]],
        video: "z2", poster: "z2", stats: [] },
      z3: { c: "btt", title: "Ep.3 · The Advisor", who: "Ahmed Shaaban · business advisor", format: "Reel · documentary", date: "Ep.3",
        hook: "حققت e-commerce و commercial sales باكتر من مليون دولار",
        concept: "The advisor's track record, more than a million dollars in e-commerce and commercial sales, and why he believes in Zata.",
        why: "An outside expert backing the brand adds weight the founders can't give themselves.", target: "Credibility.",
        shoot: ZBT([["B-roll", "The product in the kitchen."], ["Sound", "His voice, Arabic and English subtitles burned in."]]),
        frames: [["z3", "Cold open, episode card"], ["z-splash", "Close angle"], ["z-pan", "Product B-roll"], ["z-end", "End card"]],
        palette: ["#F2E2CC", "#8A5A2B", "#2A2A2A", "#F2B880"], mood: ["credible", "warm", "business", "documentary"],
        cols: ["Beat", "On screen", "Job"],
        script: [["1", "Black-and-white cold open", "Hook: his numbers"], ["2", "Behind the Taste · Ep.3 The Advisor", "Series card"], ["3", "Interview: his background and what he sees in Zata", "Credibility"], ["4", "Product B-roll", "The oil"], ["End", "Zata card", "Sign-off"]],
        video: "z3", poster: "z3", stats: [] },
      z4: { c: "btt", title: "Ep.4 · The Vision", who: "Ahmed Shaaban · business advisor", format: "Reel · documentary", date: "Ep.4",
        hook: "وهيوفروا حاجة مش موجودة في مصر",
        concept: "Where Zata is going: something that doesn't exist in Egypt yet, the first Egyptian wellness online platform.",
        why: "After the people and the problem, the series shows the bigger picture.", target: "Makes Zata bigger than one bottle.",
        shoot: ZBT([["B-roll", "The bottle in a splash of oil and leaves, and in the kitchen."], ["Sound", "His voice, subtitles burned in."]]),
        frames: [["z4", "Cold open, episode card"], ["z-splash", "Close angle"], ["z-pan", "Product B-roll"], ["z-end", "End card"]],
        palette: ["#F2E2CC", "#8A5A2B", "#6B8E3A", "#F2B880"], mood: ["vision", "ambitious", "warm", "documentary"],
        cols: ["Beat", "On screen", "Job"],
        script: [["1", "Black-and-white cold open", "Hook"], ["2", "Behind the Taste · Ep.4 The Vision", "Series card"], ["3", "Interview: the first Egyptian wellness online platform", "The vision"], ["4", "Product B-roll", "The oil"], ["End", "Zata card", "Sign-off"]],
        video: "z4", poster: "z4", stats: [] },
      z9: { c: "btt", title: "Ep.5 · The Source", who: "Ahmed Hegazy · co-founder", format: "Reel · documentary", date: "Ep.5",
        hook: "حتى انت كمان لازم تبقى عارف الرحلة",
        concept: "The journey from the olive to the bottle in your kitchen, and why you should know it too.",
        why: "Knowing where the oil comes from is the first step to trusting it.", target: "Connects the people to the product.",
        shoot: ZBT2([["Sound", "His voice, subtitles burned in."]]),
        frames: [["z9", "Cold open, episode card"], ["z-bw2", "The wide"], ["z15", "Same set, Ep.6"], ["z-end", "End card"]],
        palette: ["#F2E2CC", "#5E9C94", "#FFFFFF", "#F2B880"], mood: ["origin", "journey", "warm", "documentary"],
        cols: ["Beat", "On screen", "Job"],
        script: [["1", "Black-and-white cold open", "Hook: know the journey"], ["2", "Behind the Taste · Ep.5 The Source", "Series card"], ["3", "Interview: from the olive to your kitchen", "The source"], ["End", "Zata card", "Sign-off"]],
        video: "z9", poster: "z9", stats: [] },
      z15: { c: "btt", title: "Ep.6 · The Idea", who: "Ahmed Hegazy · co-founder", format: "Reel · documentary", date: "Ep.6",
        hook: "وكل الموضوع إن هما كلهم بيوعدوك بحاجات",
        concept: "Why the idea started: every brand makes promises, but few can prove they keep them.",
        why: "Ends the series on the reason Zata exists.", target: "Closes the series.",
        shoot: ZBT2([["Sound", "His voice, subtitles burned in."]]),
        frames: [["z15", "Cold open, episode card"], ["z-bw2", "The wide"], ["z9", "Ep.5"], ["z-end", "End card"]],
        palette: ["#F2E2CC", "#5E9C94", "#FFFFFF", "#F2B880"], mood: ["honest", "promise", "warm", "closing"],
        cols: ["Beat", "On screen", "Job"],
        script: [["1", "Black-and-white cold open", "Hook: everyone makes promises"], ["2", "Behind the Taste · Ep.6 The Idea", "Series card"], ["3", "Interview: the idea behind Zata", "The why"], ["End", "Zata card", "Sign-off"]],
        video: "z15", poster: "z15", stats: [] },
      z8: { c: "story", title: "How the story started", who: "Mohamed Medhat · founder", format: "Reel · origin film", date: "Origin",
        hook: "أربع شباب متعودين إن هما بيقعدوا كل ويك إند مع بعض",
        concept: "Four friends who met every weekend, and the conversation that turned into a brand.",
        why: "A brand with a beginning people can retell is easier to remember and to trust.", target: "Shares and saves.",
        shoot: { kind: "zt", cams: "ab", tubes: ["#E85CC8"], rows: [["Cameras", "Two: the main camera front-on and the side camera close on the left. No moving camera on this one."], ["Lighting", ZLIGHT], ["Wall", "An extra pink tube washing the wall behind him."], ["Title", "“The Zata Story · إزاي بدأت الحكاية” over the opening."], ["Sound", "His voice, subtitles burned in."]] },
        frames: [["z8", "The opening title"], ["z-side", "The close side angle"], ["z-pour", "Same founder, Behind the Taste"], ["z-end", "End card"]],
        palette: ["#2A1030", "#D454C8", "#5E9C94", "#F2E2CC"], mood: ["origin", "friends", "bold colour", "story"],
        cols: ["Beat", "On screen", "Job"],
        script: [["1", "The Zata Story · إزاي بدأت الحكاية", "Title"], ["2", "Wide and close angles", "Four friends, every weekend"], ["3", "Close side angle", "The idea"], ["End", "Zata card", "Sign-off"]],
        video: "z8", poster: "z8", stats: [] },
      z5: { c: "o101", title: "هادي ولا عتيق؟", who: "Mohamed Medhat", format: "Reel · explainer", date: "Mild or aged",
        hook: "هادي ولا عتيق؟ اعرف الفرق في أقل من دقيقة",
        concept: "Mild or aged olive oil? The difference in under a minute: what each one tastes like and what it's for, with a card for every point, ending on “which one would you pick?”",
        why: "One simple question people actually ask, answered fast.", target: "Saves.",
        shoot: Z101([["Sound", "His voice, subtitles burned in."]]),
        frames: [["z5", "The question card"], ["z-cards", "A card per point"], ["z6", "Same set"], ["z-end", "End card"]],
        palette: ["#B8B0F0", "#5E9C94", "#6B6A2E", "#F2E2CC"], mood: ["clear", "quick", "educational", "friendly"],
        cols: ["Card", "On screen", "Job"], rtl: true,
        script: [["Hook", "هادي ولا عتيق؟ اعرف الفرق في أقل من دقيقة", "The question"], ["1", "الهادي", "The mild one"], ["2", "العتيق", "The aged one"], ["End", "هتختار مين فيهم؟", "Ask the viewer"]],
        video: "z5", poster: "z5", stats: [] },
      z6: { c: "o101", title: "ليه في زيت زيتون غالي وزيت رخيص؟", who: "Mohamed Medhat", format: "Reel · explainer", date: "The price",
        hook: "ليه في زيت زيتون غالي وزيت رخيص؟",
        concept: "Why is some olive oil expensive and some cheap? Because making it properly is costly: harvesting, pressing, bottling, storage, one card each.",
        why: "Answers the price question before anyone asks it.", target: "Makes the price make sense.",
        shoot: Z101([["Sound", "His voice, subtitles burned in."]]),
        frames: [["z6", "The question card"], ["z-steps", "Each step on a card"], ["z5", "Same set"], ["z-end", "End card"]],
        palette: ["#B8B0F0", "#5E9C94", "#6B6A2E", "#F2E2CC"], mood: ["clear", "honest", "educational", "price"],
        cols: ["Card", "On screen", "Job"], rtl: true,
        script: [["Hook", "ليه في زيت زيتون غالي وزيت رخيص؟", "The question"], ["1", "ليه الفرق موجود؟", "Set up"], ["2", "صناعة مكلفة جدًا", "The answer"], ["3", "القطف · العصر · التعبئة والتغليف · التخزين", "The steps"], ["End", "Zata card", "Sign-off"]],
        video: "z6", poster: "z6", stats: [] },
      z7: { c: "o101", title: "مش كل زيت زيتون زي بعضه", who: "Mohamed Medhat", format: "Reel · explainer", date: "The price, re-cut",
        hook: "مش كل زيت زيتون زي بعضه: نفس الطعم؟ نفس الريحة؟",
        concept: "The same answer as the price video with a sharper hook, ending on a direct call to order from the website.",
        why: "A second hook and a clear next step turn the same knowledge into orders.", target: "Orders from the website.",
        shoot: Z101([["Call to action", "Ends on “اطلب دلوقتي من الويبسايت”."]]),
        frames: [["z7", "The new hook"], ["z-steps", "Each step on a card"], ["z6", "The first version"], ["z-end", "End card"]],
        palette: ["#B8B0F0", "#5E9C94", "#E8C547", "#F2E2CC"], mood: ["direct", "clear", "conversion", "educational"],
        cols: ["Card", "On screen", "Job"], rtl: true,
        script: [["Hook", "مش كل زيت زيتون زي بعضه · نفس الطعم؟ نفس الريحة؟", "Sharper hook"], ["1", "ليه الفرق موجود؟", "Set up"], ["2", "صناعة مكلفة جدًا", "The answer"], ["3", "القطف · العصر · التعبئة والتغليف · التخزين", "The steps"], ["End", "اطلب دلوقتي من الويبسايت", "Order now"]],
        video: "z7", poster: "z7", stats: [] },
      z10: { c: "myth", title: "Myth 01 · Early Harvest", who: "Ahmed Hegazy", format: "Reel · myth-buster", date: "Myth 01",
        hook: "خرافة؟ أنا اشتريت زيت زيتون Early Harvest",
        concept: "The myth: “I bought Early Harvest olive oil”. The fact: what that label really means, and why a bottle can't just claim it.",
        why: "Labels confuse people, and an expert who clears it up earns trust.", target: "Comments and shares.",
        shoot: ZMF([["Sound", "His voice, key lines as captions."]]),
        frames: [["z10", "The myth card"], ["z-fact", "The fact"], ["z11", "Myth 02"], ["z-end", "End card"]],
        palette: ["#C9A0F0", "#E85C5C", "#6B6A2E", "#F2F2F2"], mood: ["myth", "fact", "playful", "expert"],
        cols: ["Part", "On screen", "Job"], rtl: true,
        script: [["Myth", "أنا اشتريت زيت زيتون Early Harvest", "The myth, black and white"], ["Fact", "الحقيقة", "The correction, in colour"], ["End", "Zata card", "Sign-off"]],
        video: "z10", poster: "z10", stats: [] },
      z11: { c: "myth", title: "Myth 02 · The throat burn", who: "Ahmed Hegazy", format: "Reel · myth-buster", date: "Myth 02",
        hook: "جبت زيت أصلي، متأكد إنه أصلي عشان بيعمل حرقة في الزور",
        concept: "The myth: a burn in the throat proves the oil is real. The fact: what that bite actually tells you.",
        why: "Corrects a test almost everyone uses.", target: "Comments and shares.",
        shoot: ZMF([["Sound", "His voice, key lines as captions."]]),
        frames: [["z11", "The myth card"], ["z-fact", "The fact"], ["z10", "Myth 01"], ["z-end", "End card"]],
        palette: ["#C9A0F0", "#E85C5C", "#6B6A2E", "#F2F2F2"], mood: ["myth", "fact", "playful", "expert"],
        cols: ["Part", "On screen", "Job"], rtl: true,
        script: [["Myth", "جبت زيت أصلي، متأكد إنه أصلي عشان بيعمل حرقة في الزور", "The myth"], ["Fact", "الحقيقة", "The correction"], ["End", "Zata card", "Sign-off"]],
        video: "z11", poster: "z11", stats: [] },
      z12: { c: "myth", title: "Myth 03 · Hair treatment", who: "Ahmed Hegazy", format: "Reel · myth-buster", date: "Myth 03",
        hook: "أنا جبت زيت زيتون علاج لشعري",
        concept: "The myth: olive oil as a hair treatment. The fact: what it does and doesn't do.",
        why: "A popular habit, answered honestly.", target: "Comments and shares.",
        shoot: ZMF([["Sound", "His voice, key lines as captions."]]),
        frames: [["z12", "The myth card"], ["z-fact", "The fact"], ["z13", "Myth 04"], ["z-end", "End card"]],
        palette: ["#C9A0F0", "#E85C5C", "#6B6A2E", "#F2F2F2"], mood: ["myth", "fact", "playful", "expert"],
        cols: ["Part", "On screen", "Job"], rtl: true,
        script: [["Myth", "أنا جبت زيت زيتون علاج لشعري", "The myth"], ["Fact", "الحقيقة", "The correction"], ["End", "Zata card", "Sign-off"]],
        video: "z12", poster: "z12", stats: [] },
      z13: { c: "myth", title: "Myth 04 · On a diet", who: "Ahmed Hegazy", format: "Reel · myth-buster", date: "Myth 04",
        hook: "يا عم بدأت دايت، فبزود زيت الزيتون",
        concept: "The myth: on a diet, so pour on more olive oil. The fact: healthy doesn't mean unlimited.",
        why: "Health is a big reason people buy olive oil, so it's worth getting right.", target: "Comments and shares.",
        shoot: ZMF([["Sound", "His voice, key lines as captions."]]),
        frames: [["z13", "Cold open"], ["z-fact", "The fact"], ["z12", "Myth 03"], ["z-end", "End card"]],
        palette: ["#C9A0F0", "#E85C5C", "#6B6A2E", "#F2F2F2"], mood: ["myth", "fact", "playful", "expert"],
        cols: ["Part", "On screen", "Job"], rtl: true,
        script: [["Myth", "يا عم بدأت دايت، فبزود زيت الزيتون", "The myth"], ["Fact", "الحقيقة", "The correction"], ["End", "Zata card", "Sign-off"]],
        video: "z13", poster: "z13", stats: [] },
      z14: { c: "myth", title: "Myth 05 · The 300-pound litre", who: "Ahmed Hegazy", format: "Reel · myth-buster", date: "Myth 05",
        hook: "ليه يا صديقي؟ ما أنا بجيب اللتر بـ300 جنيه",
        concept: "The myth: why pay more when a litre costs 300 pounds? The fact: making olive oil properly is very costly, so the cheap litre had to cut something.",
        why: "Ends the series on the price objection, the one that matters most for sales.", target: "Closes the series.",
        shoot: ZMF([["Sound", "His voice, key lines as captions."]]),
        frames: [["z14", "Cold open"], ["z-fact", "The fact"], ["z6", "The same idea, in 101"], ["z-end", "End card"]],
        palette: ["#C9A0F0", "#E85C5C", "#6B6A2E", "#F2F2F2"], mood: ["myth", "fact", "price", "expert"],
        cols: ["Part", "On screen", "Job"], rtl: true,
        script: [["Myth", "ليه يا صديقي؟ ما أنا بجيب اللتر بـ300 جنيه", "The myth"], ["Fact", "الفكرة إن صناعة زيت الزيتون دي صناعة مكلفة جدًا", "The correction"], ["End", "Zata card", "Sign-off"]],
        video: "z14", poster: "z14", stats: [] }
    }
  };

  const CASES = [SHOBEIR, BEFIT, EVERGOLD, MSI, NEXTGEN, ZATA, HD];
  let DATA = CASES[0];

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const root = document.getElementById("cProcess");
  if (!root) return;
  const camp = (id) => DATA.campaigns.find((c) => c.id === id);
  const img = (key) => DATA.img + ((DATA.files && DATA.files[key]) || key) + DATA.ext;
  const PU = (k, id) => { const P = (window.CP_PURPOSE || {})[DATA.tab] || {}; return k === "strategy" ? P.strategy : (P[k] || {})[id]; };
  const posBlk = (u, cls) => u ? `<div class="${cls}"><div><span>What it positions</span><p>${esc(u.pos)}</p></div><div><span>Why I chose it</span><p>${esc(u.why)}</p></div></div>` : "";
  const cover = (c) => { const id = c.order[0], p = c.pieces[id]; return c.planned ? "" : c.img + ((c.files && c.files[p.poster]) || p.poster) + c.ext; };
  const PHONE = () => matchMedia("(max-width: 640px)").matches;
  let ACC = " open";
  const CH = [["brief", "The brief"], ["strategy", "Strategy"], ["campaigns", "Campaigns"], ["calendar", "Calendar"], ["pieces", "The pieces"], ["results", "Results"]];
  const chip = (id) => { const p = DATA.pieces[id], c = camp(p.c); return `<button class="cp-chip" data-go="${id}" data-c="${c.id}" style="--c:${c.color}"><b>${esc(p.format.split(" · ")[1] || p.format)}</b>${esc(p.title)}</button>`; };
  const hd = (n, t, s) => `<header class="cp-h"><span class="cp-n">${String(n).padStart(2, "0")}</span><div><h3>${t}</h3><p>${s}</p></div></header>`;

  // A small top-down plan of the set-up.
  function plan(kind, color, sh = {}) {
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
    else if (kind === "cage") g = `<path d="M40 44 L70 14 L190 14 L220 44" stroke="#3A4258" stroke-width="2" fill="none" stroke-dasharray="3 3"/>${lbl(130, 34, "octagon cage · backdrop")}<path d="M60 8 H200" stroke="#F4EEE3" stroke-opacity=".5" stroke-width="2"/>${cone(130, 160, 84)}${person(130, 70)}${lbl(130, 100, "seated · to camera")}<path d="M130 70 L188 128" stroke="#FFFFFF" stroke-opacity=".25" stroke-dasharray="2 4"/><circle cx="196" cy="118" r="8" fill="#FFFFFF"/>${lbl(222, 108, "key · 45°")}${cam(130, 168, -90)}${lbl(130, 198, "one camera · eye level")}`;
    else if (kind === "studio") g = `<rect x="30" y="10" width="200" height="22" rx="6" fill="#06070A" stroke="#1A2030"/>${lbl(130, 25, "dark backdrop")}<rect x="70" y="36" width="120" height="4" rx="2" fill="#6E5BD6" opacity=".9"/>${lbl(130, 52, "blue-violet backlight")}${cone(130, 164, 84)}${person(130, 76)}${lbl(130, 104, "me · to camera")}<path d="M130 76 L188 128" stroke="#FFFFFF" stroke-opacity=".25" stroke-dasharray="2 4"/><circle cx="196" cy="118" r="8" fill="#FFFFFF"/>${lbl(222, 108, "white key")}${cam(130, 170, -90)}${lbl(130, 198, "camera · eye level")}`;
    else if (kind === "zt") { const cams = sh.cams || "a", tubes = sh.tubes || [];
      g = `<rect x="34" y="10" width="192" height="22" rx="6" fill="#1A2030"/>${tubes.map((t, i) => `<rect x="${tubes.length > 1 ? 66 + i * 70 : 90}" y="34" width="${tubes.length > 1 ? 58 : 80}" height="5" rx="2.5" fill="${t}"/>`).join("")}${lbl(130, 25, tubes.length ? "wall · tube wash" : "wall · warm glow")}${cone(130, 164, 82)}${person(130, 72)}${lbl(130, 101, "speaker")}<path d="M130 72 L188 128" stroke="#FFFFFF" stroke-opacity=".25" stroke-dasharray="2 4"/><circle cx="196" cy="118" r="8" fill="#FFFFFF"/>${lbl(204, 140, "key 45° · 5600K")}<path d="M50 62 L96 30" stroke="#F2B33D" stroke-opacity=".45" stroke-dasharray="2 4"/><circle cx="46" cy="66" r="8" fill="#F2B33D"/>${lbl(50, 88, "warm 2600K")}${cam(130, 172, -90)}${lbl(130, 200, "A · main")}${cams.includes("b") ? `${cam(70, 104, -20)}${lbl(54, 126, "B · side, close")}` : ""}${cams.includes("c") ? `<path d="M156 136 Q 196 150 204 170" stroke="${color}" stroke-width="2" fill="none" stroke-dasharray="4 4"/>${cam(206, 176, -120)}${lbl(226, 200, "C · moving")}` : ""}${sh.asker ? `<circle cx="96" cy="182" r="7" fill="#93A0C0"/>${lbl(70, 200, "asker")}` : ""}`; }
    else if (kind === "twocam") g = `<rect x="34" y="10" width="192" height="22" rx="6" fill="${color}" opacity=".55"/>${lbl(130, 25, "coloured wall wash")}${cone(130, 164, 82)}${person(130, 70)}${lbl(130, 99, "subject")}<circle cx="196" cy="118" r="8" fill="#FFFFFF"/>${lbl(222, 108, "soft key")}${cam(130, 172, -90)}${lbl(130, 200, "main · front")}${cam(46, 140, -45)}${lbl(46, 166, "side angle")}`;
    else if (kind === "onecam") g = `<rect x="34" y="10" width="192" height="22" rx="6" fill="${color}" opacity=".55"/>${lbl(130, 25, "coloured wall wash")}${cone(130, 164, 82)}${person(130, 70)}${lbl(130, 99, "subject")}<circle cx="196" cy="118" r="8" fill="#FFFFFF"/>${lbl(222, 108, "soft key")}${cam(130, 172, -90)}${lbl(130, 200, "one camera · wide + punch-in")}<rect x="22" y="56" width="60" height="30" rx="6" fill="#F4EEE3" opacity=".85"/>${lbl(52, 100, "cards")}`;
    else if (kind === "athlete") g = `${person(100, 70)}${lbl(100, 44, "athlete")}<circle cx="168" cy="62" r="10" fill="#93A0C0"/>${lbl(168, 40, "coach")}<path d="M30 178 Q 70 120 120 140 T 230 150" stroke="${color}" stroke-width="2" fill="none" stroke-dasharray="5 5"/>${cam(120, 140, -100)}${lbl(130, 198, "handheld · low & wide · moving")}<rect x="216" y="20" width="20" height="70" rx="4" fill="#C8302E" opacity=".6"/>${lbl(226, 104, "red wall")}`;
    else if (kind === "poster") g = `<rect x="30" y="14" width="200" height="170" rx="6" fill="#2A2A2C"/><g transform="rotate(-5 130 96)"><rect x="80" y="40" width="100" height="120" rx="3" fill="#EDEBE6"/><rect x="88" y="48" width="84" height="80" fill="#1A2030"/>${person(110, 88)}${person(130, 84)}${person(150, 88)}</g><rect x="140" y="28" width="40" height="10" fill="#F4EEE3" opacity=".35" transform="rotate(20 160 33)"/>${lbl(130, 200, "blurred photo + taped polaroid")}`;
    else g = `<rect x="26" y="40" width="58" height="96" rx="6" fill="#1A2030"/><rect x="100" y="40" width="58" height="96" rx="6" fill="${color}" opacity=".35"/><rect x="174" y="40" width="58" height="96" rx="6" fill="#1A2030"/>${lbl(55, 92, "voice")}${lbl(129, 92, "b-roll")}${lbl(203, 92, "voice")}${lbl(130, 162, "interviews + b-roll, cut as one")}`;
    return `<svg viewBox="0 0 260 210" role="img" aria-label="Set-up plan"><defs><linearGradient id="rgb" x1="0" x2="1"><stop offset="0" stop-color="#7A62E0"/><stop offset=".5" stop-color="#3FB5B0"/><stop offset="1" stop-color="#E59AA8"/></linearGradient></defs>${g}</svg>`;
  }

  function pieceBlock(id, n, total) {
    const p = DATA.pieces[id], c = camp(p.c);
    const video = p.gallery
      ? `<div class="cp-ig" data-ig><div class="cp-ig-h"><i></i><b>${esc((DATA.ig || ["paragon.adeer"])[0])}</b><span>${esc((DATA.ig || [0, "Sumou Boulevard"])[1])}</span></div>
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
          ${DATA.planned ? `<div class="cp-plancard"><span>${esc(p.format.split(" · ")[0])}</span><b>${esc(p.format.split(" · ")[1] || "")}</b><i>${esc(p.channel || "")}</i><em>${esc(p.date)}</em></div>` : p.gallery ? video : `<div class="cp-phone"><div class="cp-screen">${video}</div></div>`}
          ${DATA.planned ? `<div class="cp-pp-res"><div class="cp-wide"><span>Status</span><b class="cp-st">Planned · ${esc(p.target)}</b></div></div>` : `<div class="cp-pp-res">
            ${p.stats.length ? p.stats.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("") : `<div class="cp-wide"><span>Result</span><b class="cp-sm">Final cut</b></div>`}
            ${p.link ? `<a class="cp-live" href="${p.link}" target="_blank" rel="noopener">Watch on Instagram ↗</a>` : ""}
          </div>`}
        </div>
        <div class="cp-pp-r">
          <section class="cp-blk"><div class="cp-label">The idea</div>
            <p class="cp-hook"><span>Hook</span><bdi>${esc(p.hook)}</bdi></p>
            <p>${esc(p.concept)}</p>
            <div class="cp-label">Why it works</div><p>${esc(p.why)}</p>
            <ol class="cp-chain"><li><span>This piece</span>${esc(p.target)}</li><li><span>Its campaign</span>${esc(c.goal)}</li><li><span>The strategy</span>${esc(c.serves)}</li></ol>
            ${posBlk(PU("pieces", id), "cp-pos cp-pos-s")}
          </section>
          ${p.shoot ? `<details class="cp-blk cp-shoot cp-acc"${ACC}><summary class="cp-label">How it's shot</summary>
            <div class="cp-shoot-g"><div class="cp-plan">${plan(p.shoot.kind, c.color, p.shoot)}</div>
            <dl>${p.shoot.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
          </details>` : ""}
          ${p.script ? `<details class="cp-blk cp-acc"${ACC}><summary class="cp-label">Script</summary>
            <div class="cp-sheet">
              <div class="cp-row cp-row-h"><span>${p.cols[0]}</span><span>${p.cols[1]}</span><span>${p.cols[2]}</span></div>
              ${p.script.map(([t, a, b]) => `<div class="cp-row"><span>${esc(t)}</span><span${p.rtl ? ' dir="rtl" lang="ar"' : ""}>${esc(a)}</span><span>${esc(b)}</span></div>`).join("")}
            </div>
          </details>` : ""}
          ${p.frames ? `<details class="cp-blk cp-acc"${ACC}><summary class="cp-label">Look & feel</summary>
            <div class="cp-strip">${p.frames.map(([src, cap]) => `<figure><img src="${img(src)}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>
            <div class="cp-look"><div class="cp-pal">${p.palette.map((h) => `<i style="background:${h}" title="${h}"></i>`).join("")}</div><div class="cp-words">${p.mood.map((w) => `<em>${esc(w)}</em>`).join("")}</div></div>
            ${p.refs && p.refs.length ? `<div class="cp-refs"><span class="cp-label">References</span>${p.refs.map((l) => `<a href="${l.u}" target="_blank" rel="noopener">${esc(l.t)} ↗</a>`).join("")}</div>` : ""}
          </details>` : ""}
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
    ACC = PHONE() ? "" : " open";
    const total = DATA.order.length;
    root.innerHTML = `
  <div class="cp-index wrap" role="tablist" aria-label="Case studies">${CASES.map((c, k) => `<button role="tab" data-case="${k}" aria-selected="${c === DATA}" class="cp-ix${c === DATA ? " on" : ""}${c.planned ? " plan" : ""}">${c.planned ? `<span class="cp-ix-plan">Strategy</span>` : `<img src="${cover(c)}" alt="" loading="lazy">`}<b>0${k + 1}</b><strong>${esc(c.tab)}</strong><em>${esc(c.planned ? "Launch plan" : c.order.length + (c.order.length > 1 ? " pieces" : " piece"))}</em></button>`).join("")}</div>
  <div class="cp-head wrap">
    <div class="cp-eyebrow"><span>Case study 0${CASES.indexOf(DATA) + 1}</span><i></i><span>${esc(DATA.client)}</span><i></i><span>${esc(DATA.period)}</span></div>
    <h2 class="cp-ctitle">${esc(DATA.tab)}</h2>
    <p class="cp-lead">${esc(DATA.lead)}</p>
  </div>
  <div class="cp-body wrap">
    <nav class="cp-rail" aria-label="Process steps">${CH.map(([id, n], k) => (n = DATA.planned && id === "results" ? "Targets" : n, 0) || `<a href="#cp-${id}" data-ch="${id}"><b>${String(k + 1).padStart(2, "0")}</b><span>${n}</span></a>`).join("")}</nav>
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
          ${posBlk(PU("strategy"), "cp-pos")}
          <div class="cp-pillars">${DATA.strategy.pillars.map(([n, d], k) => `<div style="--c:${(DATA.campaigns[k] || DATA.campaigns[k % DATA.campaigns.length]).color}"><span>Pillar ${k + 1}</span><h4>${n}</h4><p>${d}</p></div>`).join("")}</div>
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
            ${posBlk(PU("campaigns", c.id), "cp-pos cp-pos-s")}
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
        ${hd(5, "The pieces", DATA.planned ? "Every planned piece, one by one: the format, the idea and the job it does." : "Every piece, one by one: the video, the idea, how it was shot, the script and how it did.")}
        <div class="cp-pps">${DATA.order.map((id, k) => (k === 0 || DATA.pieces[DATA.order[k - 1]].c !== DATA.pieces[id].c ? `<div class="cp-pp-sep" style="--c:${camp(DATA.pieces[id].c).color}">${esc(camp(DATA.pieces[id].c).name)}</div>` : "") + pieceBlock(id, k + 1, total)).join("")}</div>
      </section>
      <section class="cp-ch" id="cp-results" data-ch="results">
        ${DATA.planned ? hd(6, "Targets", "What the plan is built to deliver, and the rhythm behind it.") + `<div class="cp-kpis">${DATA.targets.map(([w, n, t]) => `<div><span>${esc(w)}</span><b>${esc(n)}</b><p>${esc(t)}</p></div>`).join("")}</div>` : `${hd(6, "Results", "Everything that went live, side by side. Tap one to jump to it.")}
        <div class="cp-board2">${DATA.order.map((id) => { const p = DATA.pieces[id], c = camp(p.c); const likes = (p.stats.find((s) => s[0] === "Likes") || [])[1];
          return `<button class="cp-tile" data-go="${id}" style="--c:${c.color}"><img src="${img(p.poster)}" alt="" loading="lazy"><span class="cp-tile-t">${esc(p.title)}</span><span class="cp-tile-m">${likes ? `<b>${likes}</b> likes` : "Final cut"} · ${esc(p.date)}</span></button>`; }).join("")}</div>`}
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
    if (cs) { mount(+cs.dataset.case); $(".cp-head", root).scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    const go = e.target.closest("[data-go]");
    if (go) { const el = $("#cpp-" + go.dataset.go); if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.remove("cp-flash"); void el.offsetWidth; el.classList.add("cp-flash"); } }
  });
  // Only one video plays at a time.
  root.addEventListener("play", (e) => { if (!e.target.controls) return; root.querySelectorAll("video[controls]").forEach((v) => { if (v !== e.target) v.pause(); }); }, true);
  mount(0);
})();
