/* From brief to feed: one real client job, walked through from the brief to what went live.
   Client: Paragon | Adeer. Job: launching Mostafa Shobeir as the brand's ambassador (September 2026). */
(function () {
  
  const L = (u, t) => ({ u, t });
  const SHOBEIR = {
    tab: "Mostafa Shobeir × Paragon | Adeer",
    lead: "Launching goalkeeper Mostafa Shobeir as the face of Paragon | Adeer. The brief became a strategy, the strategy became three campaigns, and every piece had a reason to exist.",
    calNote: "Everything was shot in one evening, then released across launch week. Tap a piece to open it.",
    client: "Paragon | Adeer",
    img: "projects/shobeir/",
    period: "Ambassador launch · Sept 2026",
    brief: {
      ask: [
        "Announce Mostafa Shobeir, goalkeeper for Egypt and Al Ahly, as the new Paragon | Adeer ambassador.",
        "Make it feel like a signing, not an ad.",
        "Tie him to Sumou Boulevard: sport, community, a healthy way of living.",
        "Everything comes from one evening: the signing event."
      ],
      notes: [
        ["Goal", "A launch week people talk about, and a face for Sumou Boulevard's sport and lifestyle story."],
        ["Audience", "Football fans who follow Shobeir, and buyers who follow the brand."],
        ["Tone", "Calm, confident, premium. Like the man himself between the posts."],
        ["Deliverables", "An announcement reel, signing coverage, a sit-down interview and a quick-fire This or That."],
        ["On the day", "One shoot, four formats. Every set-up planned before he walked in."]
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
      { id: "gloves", name: "Beyond the Gloves", tag: "Interview + fun", color: "#E59AA8", when: "Launch week",
        goal: "Let people meet the man, and connect him to Sumou Boulevard.", job: "Watch time and follows",
        serves: "Closes the strategy: his values become the brand's values." }
    ],
    week: { label: "Launch week · September 2026", days: [["Sat", 12], ["Sun", 13], ["Mon", 14], ["Tue", 15], ["Wed", 16], ["Thu", 17], ["Fri", 18]],
      posts: { 16: ["reveal", "interview"], 17: ["signing"] }, shoot: 15, more: ["night", "tot"] },
    pieces: {
      reveal: { c: "reveal", title: "A name that needs no introduction", format: "Reel · announcement", date: "Sept 16",
        hook: "Only his shoes. Then half a face. Who is it?",
        concept: "A slow reveal in six shots: shoes, half a face, then Mostafa in his goalkeeper gloves introducing himself. He covers the lens with his glove, and when the hand moves away we're at the Paragon | Adeer event.",
        why: "Fans know him instantly, so hiding him is the hook. The glove covering the camera is a goalkeeper's move, and it's the cut that takes us from the person to the partnership.",
        target: "Reach on launch day: a reveal makes people watch to the end and send it on.",
        frames: [["s-shoes", "Shot 1 · the shoes"], ["s-back", "Building up the walk-in"], ["s-portrait", "Shot 4 · hand covers the lens"], ["s-sign-wide", "Shot 5 · the event revealed"]],
        palette: ["#14100C", "#C8892E", "#EDE3CF", "#2F4A2C"], mood: ["mystery", "slow reveal", "warm night", "confident"],
        refs: [L("https://www.instagram.com/p/Dc60TQ_tMJ_/", "Announcement ref 1"), L("https://www.instagram.com/p/DbSl5XLMTI3/", "Announcement ref 2"), L("https://www.instagram.com/p/DF0iLsFNlWH/", "Announcement ref 3"), L("https://www.instagram.com/p/DcAt0I6Mjhg/", "Announcement ref 4"), L("https://www.instagram.com/p/Dbv5DzRoFPI/", "Announcement ref 5")],
        cols: ["Shot", "Picture", "Line"],
        script: [["1", "Close-up of Mostafa's shoes. Only his feet, no identity.", "—"], ["2", "Close-up of half his face, looking into the lens. Still not fully revealed.", "—"], ["3", "Medium shot: full reveal, wearing his goalkeeper gloves.", "“I'm Mostafa Shobeir. I'm a professional football player.”"], ["4", "He raises his gloved hand until it covers the lens. The frame goes dark.", "—"], ["5", "Hand moves away: he's at the event, Paragon | Adeer branding behind him.", "—"], ["6", "Straight to camera.", "“Today, I'm happy to be here with Paragon Adeer.”"]],
        result: { poster: "s-portrait", link: "https://www.instagram.com/reel/DdWwek3oHNL/", stats: [["Likes", "9,237"], ["Posted", "Sept 16"]] } },
      signing: { c: "signing", title: "The moment it became official", format: "Reel · signing coverage", date: "Sept 17",
        hook: "Walking up the red stairs, back to camera.",
        concept: "A cinematic recap of the signing: the walk in, the contract, signing balls and a framed photo, and the people around him. Shot handheld, close to the action.",
        why: "Coverage is the proof. Real moments in a real room make the partnership feel earned, not staged.",
        target: "Saves and comments: the brand's followers see the people and the place they know.",
        frames: [["s-sign-wide", "Signing the book"], ["s-sign-frame", "Signing the framed photo"], ["s-ball-pair", "Signed balls for the guests"], ["s-portrait", "Ending: hand to the lens"]],
        palette: ["#14100C", "#C8892E", "#EDE3CF", "#2F4A2C"], mood: ["warm", "intimate", "handheld", "celebration"],
        refs: [L("https://www.instagram.com/p/DReaX0vjRLI/", "Coverage ref 1"), L("https://www.instagram.com/p/DUQ218yDXrG/", "Coverage ref 2")],
        cols: ["Beat", "Picture", "Feel"],
        script: [["1", "Feet on the red stairs, then the walk in from behind", "Build-up, no face yet"], ["2", "Wide: the signing table under the shelves", "The moment itself"], ["3", "Close-ups: pen on the ball, pen on the frame", "Detail, texture"], ["4", "Photos with guests, signed balls", "Warmth, people"], ["5", "Rooftop at night, guests laughing", "The city around it"], ["6", "Portrait to camera", "Calm ending"]],
        result: { video: "signing", link: "https://www.instagram.com/p/DdY-OKTiKoe/", stats: [["Likes", "169"], ["Posted", "Sept 17"]] } },
      night: { c: "signing", title: "The night", format: "Reel · event coverage", date: "Launch week",
        hook: "A handshake at the door.",
        concept: "The evening around the signing: guests arriving, gifts, the long dinner table on the rooftop and the framed photo hand-over.",
        why: "It shows the community side of the brand: the people, not just the deal.",
        target: "Comments and tags from the guests who were there.",
        frames: [["n-handshake", "Arrivals"], ["n-frame-pair", "The framed photo"], ["n-balls", "Signed balls"], ["n-dinner", "Rooftop dinner"]],
        palette: ["#101318", "#D9A24A", "#F1E6D0", "#33513A"], mood: ["social", "golden", "rooftop", "family"],
        refs: [L("https://www.instagram.com/p/DReaX0vjRLI/", "Coverage ref 1"), L("https://www.instagram.com/p/DUQ218yDXrG/", "Coverage ref 2")],
        cols: ["Beat", "Picture", "Feel"],
        script: [["1", "Handshakes at the door", "Welcome"], ["2", "Group photos with signed balls", "Celebration"], ["3", "The framed photo hand-over", "A personal touch"], ["4", "Wide of the rooftop dinner", "Community"], ["5", "Group shot to close", "Together"]],
        result: { video: "night", stats: [] } },
      interview: { c: "gloves", title: "Beyond the gloves. Beyond the game.", format: "Reel · sit-down interview", date: "Sept 16",
        hook: "“What did you want to be as a kid?”",
        concept: "A sit-down with Mostafa about where it started, the turning points, pressure, the World Cup and the Messi penalty, and his family's football legacy. A second set of questions connects his view of sport to Sumou Boulevard.",
        why: "Fans know the goalkeeper. The interview lets them meet the person, and lets him say in his own words why sport and community belong in a place like Sumou.",
        target: "Watch time and follows: long-form answers keep fans watching.",
        frames: [["s-talk", "In conversation"], ["s-hand", "Between set-ups"], ["n-sign", "His signature"], ["n-frame", "His story in a frame"]],
        palette: ["#0E0D0C", "#B8873C", "#E9E2D4", "#3B3F45"], mood: ["honest", "close", "quiet", "proud"],
        refs: [L("https://www.instagram.com/p/DW6azhgI7ce/", "Interview ref 1"), L("https://www.instagram.com/p/DWio-z-jMH-/", "Interview ref 2"), L("https://youtu.be/TNOm1bojYEk", "YouTube ref 1"), L("https://youtu.be/P8B5RRXmn4I", "YouTube ref 2"), L("https://youtu.be/dL7kxDkll2I", "YouTube ref 3")],
        cols: ["#", "Question (asked in Arabic)", "Thread"], rtl: true,
        script: [["1", "كان نفسك تطلع ايه وانت صغير؟", "Where it started"], ["2", "إمتى كانت أول لحظة حسيت فيها إنك ممكن تبقى حارس مرمى كبير؟", "The spark"], ["3", "إزاي بتتعامل مع الضغط، خصوصًا إن أي خطأ من حارس المرمى بيكون واضح جدًا؟", "Pressure"], ["4", "احكيلنا عن إحساسك في اللحظة اللي وقفت فيها قدام ليونيل ميسي في ركلة الجزاء", "The big moment"], ["5", "إيه الحاجات اللي تعلمتها من تجربة والدك، وإيه الإضافات اللي بتحاول تقدمها بطريقتك؟", "Family legacy"], ["6", "من وجهة نظرك كرياضي، إيه أهمية إن المطور العقاري يهتم بالرياضة وأسلوب الحياة الصحي داخل مشروعاته؟", "Why Sumou"], ["7", "لو هتوصف رؤيتك لـSumou Boulevard من منظور رياضي، هتوصفها بإيه؟", "Why Sumou"]],
        result: { poster: "s-talk", link: "https://www.instagram.com/reel/DdW93b0IYJp/", stats: [["Likes", "2,492"], ["Posted", "Sept 16"]] } },
      tot: { c: "gloves", title: "This or That", format: "Reel · quick-fire", date: "Launch week",
        hook: "“Morning training or night training?”",
        concept: "Thirteen quick choices, answered fast with no time to think. Football, padel, Red Bull or coffee, and one cheeky Sumou Boulevard question to end on.",
        why: "Fun, fast and easy to share. It shows his personality in under a minute, and the last question puts the brand in the joke.",
        target: "Shares and comments: fans answer the same questions themselves.",
        frames: [["s-laugh", "Laughing between answers"], ["n-guests", "Quick reactions"], ["n-group", "The room joins in"], ["s-ball-pair", "Ball in hand"]],
        palette: ["#121016", "#E59AA8", "#F5EEE6", "#C8892E"], mood: ["playful", "fast", "bright", "personal"],
        refs: [L("https://www.instagram.com/p/DMdVQdStdn_/", "Quick-fire ref 1"), L("https://www.instagram.com/p/DZfQlJbokOc/", "Quick-fire ref 2"), L("https://www.instagram.com/p/DZXo-KDoOvV/", "Quick-fire ref 3"), L("https://www.instagram.com/reel/Dc-hPz0gCHB/", "Quick-fire ref 4")],
        cols: ["#", "This or that (asked in Arabic)", ""], rtl: true,
        script: [["1", "تمرين الصبح ولا تمرين بالليل؟", ""], ["2", "8 ساعات كورة ولا 8 ساعات بادل؟", ""], ["3", "التصدي لضربة جزاء ولا التصدي لانفراد؟", ""], ["4", "ركلات ترجيح ولا وقت إضافي؟", ""], ["5", "اللعب تحت ضغط الجمهور ولا اللعب في استاد هادي؟", ""], ["6", "Red Bull ولا قهوة؟", ""], ["7", "يوم كامل في الجيم ولا يوم كامل في Sumou Boulevard؟ 😆", "The brand moment"]],
        result: { poster: "s-laugh", stats: [] } }
    }
  };

  const IG = (id) => "https://www.instagram.com/reel/" + id + "/";
  const BREF = [L("https://www.instagram.com/reel/DWW2iEZjj3v/", "Testimonial ref 1"), L("https://www.instagram.com/reel/DWmPDH0iGOm/", "Testimonial ref 2")];
  const BPAL = ["#121214", "#6F6BD8", "#8E8C88", "#E8A33D"];
  const ep = (o) => Object.assign({ palette: BPAL, refs: BREF, mood: ["calm", "sculpted light", "honest", "one voice"], cols: ["#", "Talking point", "Keep out"] }, o);
  const BEFIT = {
    tab: "Befit Living × Sumou Boulevard",
    lead: "A testimonial series for Befit Living at Sumou Boulevard: five speakers, five sides of one place. I wrote the brief, the questions and the structure, then released it as a five-episode series before joining it into one film.",
    calNote: "A teaser, then one episode a day for five days, then the full film and two long-form cuts a month later. Tap a piece to open it.",
    client: "Paragon | Adeer · Sumou Boulevard",
    img: "projects/befit/", ext: ".jpg",
    period: "Testimonial series · Sept–Nov 2026",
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
    pieces: {
      teaser: ep({ c: "tease", title: "Five perspectives walk into a conversation", format: "Reel · teaser", date: "Sept 28",
        hook: "A black-and-white grid of five people. Nobody has spoken yet.",
        concept: "A short teaser that introduces the five speakers together, ending on Befit Living and Sumou Boulevard. It promises five parts and five voices, coming soon.",
        why: "A teaser turns five separate interviews into an event people wait for.",
        target: "Reach and saves before episode one.",
        frames: [["teaser", "The five, in black and white"], ["bedeir", "Episode 1 look"], ["katharina", "Episode 3 look"], ["raef", "Episode 5 look"]],
        cols: ["Beat", "Picture", "Text"],
        script: [["1", "Black-and-white cuts of the five speakers", "—"], ["2", "Grid of all five", "Befit Living · Sumou Boulevard"], ["3", "End card", "Five parts. Five voices. Coming soon."]],
        result: { poster: "teaser", link: IG("Dd14tsxoH-6"), stats: [["Likes", "337"], ["Posted", "Sept 28"]] } }),
      e1: ep({ c: "anat", title: "Ep. 1 · The Intention", format: "Reel · Bedier Rezk", date: "Sept 29",
        hook: "\"The anatomy begins with the why.\"",
        concept: "Bedier Rezk, CEO of Paragon | Adeer, sets up the big picture: what Befit Living brings to Sumou Boulevard, why each collaborator was chosen, and how it takes the Befit philosophy beyond four walls.",
        why: "The CEO opens the series, so the why comes from the person who decided it.",
        target: "Sets the tone for the next four days.",
        frames: [["bedeir", "Bedier on set"], ["teaser", "Series look"], ["full", "On location"], ["bedeir-long", "Wide context"]],
        script: [["1", "What Befit Living brings to Sumou Boulevard", "The general vision of Sumou"], ["2", "Why every collaborator is there, and their effect", "Paragon's development philosophy"], ["3", "One feature that represents the Befit Living idea", "Detailed wellness strategy"], ["4", "How it fits into people's daily routines", "\"The future of living\" clichés"]],
        result: { poster: "bedeir", link: IG("Dd4KxBRINEF"), stats: [["Likes", "222"], ["Posted", "Sept 29"]] } }),
      e2: ep({ c: "anat", title: "Ep. 2 · The Community", format: "Reel · Ali Mazhar", date: "Sept 30",
        hook: "\"What makes a place feel like home?\"",
        concept: "Ali Mazhar, founder of Befit360, on building more than a neighbourhood: a community designed to move, connect and live together, for every age and fitness level.",
        why: "Energy and belonging come best from the person who builds the community every day.",
        target: "The most-liked episode: community is what people relate to.",
        frames: [["aly", "Ali on set"], ["teaser", "Series look"], ["full", "On location"], ["katharina", "Same set, different light"]],
        script: [["1", "The original idea behind Befit Living", "Repeating the full Wellness Loop"], ["2", "Why community is at the center", "Only equipment or training talk"], ["3", "How it differs from a traditional gym", "Sumou's complete strategy"], ["4", "How every age and level can take part", "A members-only gym feel"]],
        result: { poster: "aly", link: IG("Dd6prHMIj9G"), stats: [["Likes", "555"], ["Posted", "Sept 30"]] } }),
      e3: ep({ c: "anat", title: "Ep. 3 · The Wellbeing", format: "Reel · Katharina Jaeger", date: "Oct 1",
        hook: "\"What if wellbeing was felt before it was defined?\"",
        concept: "Katharina Jaeger, founder of The Code, on the Wellness Loop: how wellbeing, hospitality (including Hilton) and the small details come together across Sumou Boulevard.",
        why: "Wellness is the strategy behind Befit Living, so it needs its own expert voice.",
        target: "Shows wellness is more than exercise.",
        frames: [["katharina", "Katharina on set"], ["teaser", "Series look"], ["full", "On location"], ["aly", "Same set, different light"]],
        script: [["1", "The wellness idea behind Sumou Boulevard", "Specific fitness classes"], ["2", "What the Wellness Loop is", "Wellness as exercise only"], ["3", "Where Befit Living fits in it", "Repeating the architecture"], ["4", "How Hilton and the rest add to it", "General claims not tied to Sumou"]],
        result: { poster: "katharina", link: IG("Dd9XHCKomiE"), stats: [["Likes", "233"], ["Posted", "Oct 1"]] } }),
      e4: ep({ c: "anat", title: "Ep. 4 · The Value", format: "Reel · Omar Nasser", date: "Oct 2",
        hook: "\"How does Befit Living make your life easier?\"",
        concept: "Omar Nasser, Chief Sales Officer, on the units and offering around Befit Living, and the idea of bringing the places you need closer to the life you want.",
        why: "Buyers need the practical side: what's offered, where, and why being next to Befit Living adds value.",
        target: "The sales voice of the series, informative, not pushy.",
        frames: [["omar", "Omar on set"], ["teaser", "Series look"], ["bedeir-long", "The master plan"], ["full", "On location"]],
        script: [["1", "Types of units around Befit Living", "Deep architecture talk"], ["2", "Sizes, floors, locations, views", "Why the master plan looks like this"], ["3", "Access and what's around it", "Repeating Bedier's experience"], ["4", "The value of being close to Befit Living", "Repeating Ali's community talk"]],
        result: { poster: "omar", link: IG("DeAzQA5odfJ"), stats: [["Likes", "448"], ["Posted", "Oct 2"]] } }),
      e5: ep({ c: "anat", title: "Ep. 5 · The Design", format: "Reel · Raef Fahmy", date: "Oct 3",
        hook: "\"What if design could shape the way we live?\"",
        concept: "Architect Raef Fahmy on the thinking behind Befit Living, where architecture, landscape and community come together with intention.",
        why: "Omar says what is offered; Raef explains why it was designed and placed that way.",
        target: "Closes the series on the details.",
        frames: [["raef", "Raef on set"], ["raef-long", "Long-form set-up"], ["full", "Plans on the table"], ["bedeir-long", "The master plan"]],
        cols: ["#", "Question (asked in Arabic)", "Thread"], rtl: true,
        script: [["1", "من وجهة نظرك كمعماري، إزاي بتشوف العمارة بشكل عام؟ وإيه اللي يخلي المشروع بالنسبة لك أكتر من مجرد مبنى شكله كويس؟", "His view"], ["2", "لما بتبدأ أي مشروع، إيه أول حاجة بتفكر فيها: شكل المبنى، تجربة الناس، حركة الناس، ولا علاقة المشروع بالمكان حواليه؟", "How he starts"], ["3", "لما بدأت تفكر في Befit Living، إيه كان الـarchitectural direction أو الفكرة الأساسية اللي حبيت المشروع يتبني حواليها؟", "The idea"], ["4", "إزاي طبيعة Befit Living أثرت على طريقة تصميمك للمداخل، الحركة، المساحات المفتوحة، وأماكن التجمع؟", "Movement"], ["5", "إزاي التصميم نفسه بيشجع الناس إنها تتحرك، تقابل بعض، وتتفاعل مع المكان؟", "Interaction"], ["6", "وإزاي شايف إن Befit Living، لما يكتمل، هيغير تجربة الناس داخل Sumou Boulevard ككل؟", "The future"]],
        result: { poster: "raef", link: IG("DeCd-jeKIo9"), stats: [["Likes", "291"], ["Posted", "Oct 3"]] } }),
      fullfilm: ep({ c: "full", title: "Five perspectives, one place", format: "Reel · full testimonial", date: "Nov 2",
        hook: "\"What happens when wellbeing becomes part of the way a place is designed?\"",
        concept: "The five episodes joined into one film, in the order the brief set: experience, offering, design, wellness, community.",
        why: "The episodes worked on their own. Together they tell the full story of Befit Living.",
        target: "One film the brand can use long after the launch.",
        frames: [["full", "Opening"], ["bedeir", "Experience"], ["omar", "Offering"], ["aly", "Community"]],
        cols: ["Part", "Speaker", "Core question"],
        script: [["1", "Bedier Rezk · Experience", "What will people see and do there?"], ["2", "Omar Nasser · Offering", "What is offered around it, and what value does it create?"], ["3", "Raef Fahmy · Design", "Why was it designed and placed this way?"], ["4", "Katharina Jaeger · Wellness", "How does it fit the Wellness Loop?"], ["5", "Ali Mazhar · Community", "How will Befit bring it to life?"]],
        result: { poster: "full", link: IG("DfPfG7QjUvS"), stats: [["Likes", "155"], ["Posted", "Nov 2"]] } }),
      bdeep: ep({ c: "full", title: "More than a collection of buildings", format: "Reel · Bedier deep dive", date: "Nov 5",
        hook: "\"What makes a development more than a collection of buildings?\"",
        concept: "A longer cut with Bedier on how Befit Living fits what Sumou Boulevard is designed to be: a place for like-minded people to weave wellbeing into everyday life.",
        why: "The CEO's full answer, for people who watched the series and want more.",
        target: "Watch time from the most engaged viewers.",
        frames: [["bedeir-long", "The master plan"], ["bedeir", "Bedier"], ["full", "On location"], ["teaser", "Series look"]],
        cols: ["Beat", "Picture", "Line"],
        script: [["1", "Aerial of the master plan", "Sumou Boulevard is based on three main pillars"], ["2", "Bedier on set", "The thinking behind it"], ["3", "Close to camera", "Befit Living as part of the bigger vision"]],
        result: { poster: "bedeir-long", link: IG("DfXgNJAoq0t"), stats: [["Likes", "136"], ["Posted", "Nov 5"]] } }),
      rdeep: ep({ c: "full", title: "Can architecture change how we move?", format: "Reel · Raef deep dive", date: "Nov 8",
        hook: "\"Can architecture influence the way we move, interact and experience a place?\"",
        concept: "A longer cut with Raef on design that goes beyond looks: how people use a space, move through it, and meet in it.",
        why: "For the people who care about the design, the full answer from the architect himself.",
        target: "Watch time on a niche, high-intent audience.",
        frames: [["raef-long", "Raef, long-form"], ["raef", "Episode 5 set"], ["full", "Plans"], ["bedeir-long", "The master plan"]],
        cols: ["#", "Question (asked in Arabic)", "Thread"], rtl: true,
        script: [["1", "لما الـDesign يطلع من الورق ويتبني فعليًا، إزاي بتتأكد إن الـFeeling اللي كنت متخيله في التصميم اتحقق على أرض الواقع؟", "From paper to site"], ["2", "إزاي الـDesign نفسه بيشجع الناس إنها تتحرك، تقابل بعض، وتتفاعل مع المكان؟ وإزاي الـArchitecture بتخلق Interaction بشكل طبيعي؟", "Interaction"], ["3", "وإزاي شايف إن Befit Living، لما يكتمل، هيغير الـOverall Experience للناس داخل Sumou Boulevard ككل؟", "The future"]],
        result: { poster: "raef-long", link: IG("Dfe8FlACRui"), stats: [["Likes", "44"], ["Posted", "Nov 8"]] } })
    }
  };

  const CASES = [SHOBEIR, BEFIT];
  let DATA = CASES[0];

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const root = document.getElementById("cProcess");
  if (!root) return;
  const camp = (id) => DATA.campaigns.find((c) => c.id === id);
  const piecesOf = (cid) => Object.entries(DATA.pieces).filter(([, p]) => p.c === cid).map(([id]) => id);
  const state = { campaign: "", piece: "" };
  const CH = [["brief", "The brief"], ["strategy", "Strategy"], ["campaigns", "Campaigns"], ["calendar", "Calendar"],
    ["piece", "The piece"], ["mood", "Reference & mood"], ["script", "Script"], ["result", "Result"]];
  const chip = (id) => { const p = DATA.pieces[id], c = camp(p.c); return `<button class="cp-chip" data-piece="${id}" data-c="${c.id}" style="--c:${c.color}"><b>${esc(p.format.split(" · ")[1] || p.format)}</b>${esc(p.title)}</button>`; };

  function mount(i) {
  DATA = CASES[i];
  root.innerHTML = `
  <div class="cp-head wrap">
    <div class="cp-eyebrow"><span>Case study</span><i></i><span>${esc(DATA.client)}</span><i></i><span>${esc(DATA.period)}</span></div>
    <h2 class="cp-title">From a brief<br>to <em>the feed.</em></h2>
    <div class="cp-cases" role="tablist">${CASES.map((c, i) => `<button role="tab" data-case="${i}" class="${c === DATA ? "on" : ""}"><span>0${i + 1}</span>${esc(c.tab)}</button>`).join("")}</div>
    <p class="cp-lead">${esc(DATA.lead)}</p>
  </div>
  <div class="cp-body wrap">
    <nav class="cp-rail" aria-label="Process steps">${CH.map(([id, n], i) => `<a href="#cp-${id}" data-ch="${id}"><b>${String(i + 1).padStart(2, "0")}</b><span>${n}</span></a>`).join("")}</nav>
    <div class="cp-flow">
      <section class="cp-ch" id="cp-brief" data-ch="brief">
        ${hd(1, "The brief", "Before anything else, I get clear on what the client actually needs.")}
        <div class="cp-brief">
          <div class="cp-said"><div class="cp-label">The ask</div>${DATA.brief.ask.map((q, i) => `<blockquote style="--r:${[-2, 1.5, -1, 2][i]}deg">${esc(q)}</blockquote>`).join("")}</div>
          <div class="cp-notes"><div class="cp-label">What I wrote down</div><dl>${DATA.brief.notes.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
        </div>
      </section>

      <section class="cp-ch" id="cp-strategy" data-ch="strategy">
        ${hd(2, "Strategy", "One line the whole team can repeat, and the thinking behind it.")}
        <div class="cp-strat">
          <p class="cp-big">${esc(DATA.strategy.line[0])} <em>${esc(DATA.strategy.line[1])}</em></p>
          <p class="cp-why">${esc(DATA.strategy.why)}</p>
          <div class="cp-pillars">${DATA.strategy.pillars.map(([n, d], i) => `<div style="--c:${DATA.campaigns[i].color}"><span>Pillar ${i + 1}</span><h4>${n}</h4><p>${d}</p></div>`).join("")}</div>
          <div class="cp-channels"><span class="cp-label">Where it lives</span>${DATA.strategy.channels.map((c) => `<i>${c}</i>`).join("")}</div>
        </div>
      </section>

      <section class="cp-ch" id="cp-campaigns" data-ch="campaigns">
        ${hd(3, "Campaigns", "Each pillar becomes a campaign with its own job. Pick one to follow it through.")}
        <div class="cp-camps">${DATA.campaigns.map((c, i) => `
          <button class="cp-camp" data-camp="${c.id}" style="--c:${c.color}">
            <span class="cp-camp-n">0${i + 1} · ${c.tag}</span>
            <h4>${c.name}</h4>
            <p>${esc(c.goal)}</p>
            <span class="cp-camp-k">Measured by · ${esc(c.job)}</span>
            <span class="cp-camp-w">${esc(c.when)} · ${piecesOf(c.id).length} piece${piecesOf(c.id).length > 1 ? "s" : ""}</span>
          </button>`).join("")}</div>
      </section>

      <section class="cp-ch" id="cp-calendar" data-ch="calendar">
        ${hd(4, "Content calendar", DATA.calNote)}
        ${calendar()}
      </section>

      <section class="cp-ch" id="cp-piece" data-ch="piece">
        ${hd(5, "The piece", "Every piece has to earn its place: what it is, why it works, and how it climbs up to the strategy.")}
        <div class="cp-ptabs" id="cpPtabs"></div>
        <div class="cp-piece" id="cpPiece"></div>
      </section>

      <section class="cp-ch" id="cp-mood" data-ch="mood">
        ${hd(6, "Reference & moodboard", "The references I gathered before the shoot, and the look we went for.")}
        <div class="cp-mood" id="cpMood"></div>
      </section>

      <section class="cp-ch" id="cp-script" data-ch="script">
        ${hd(7, "Script", "Shot list and questions, written before the day so nothing was improvised.")}
        <div class="cp-script" id="cpScript"></div>
      </section>

      <section class="cp-ch" id="cp-result" data-ch="result">
        ${hd(8, "The result", "What went live on @paragon.adeer, and how it did.")}
        <div class="cp-result" id="cpResult"></div>
      </section>
    </div>
  </div>`;

  wire();
  }
  function hd(n, t, s) { return `<header class="cp-h"><span class="cp-n">${String(n).padStart(2, "0")}</span><div><h3>${t}</h3><p>${s}</p></div></header>`; }

  function renderPiece() {
    const p = DATA.pieces[state.piece], c = camp(p.c), r = p.result;
    root.style.setProperty("--pc", c.color);
    $("#cpPtabs").innerHTML = `<span class="cp-label">${esc(c.name)}</span>` + piecesOf(c.id).map((id) =>
      `<button data-piece="${id}" class="${id === state.piece ? "on" : ""}">${esc(DATA.pieces[id].title)}</button>`).join("");
    $("#cpPiece").innerHTML = `
      <div class="cp-pcard">
        <div class="cp-pmeta"><span>${esc(p.format)}</span><span>${esc(p.date)}</span></div>
        <h4>${esc(p.title)}</h4>
        <p class="cp-hook"><span>Hook</span>${esc(p.hook)}</p>
        <div class="cp-label">The concept</div><p>${esc(p.concept)}</p>
        <div class="cp-label">Why it works</div><p>${esc(p.why)}</p>
      </div>
      <ol class="cp-ladder">
        <li class="cp-l3"><span>Strategy</span><b>${esc(DATA.strategy.line.join(" "))}</b><p>${esc(c.serves)}</p></li>
        <li class="cp-l2"><span>Campaign · ${esc(c.name)}</span><b>${esc(c.goal)}</b><p>Measured by: ${esc(c.job)}</p></li>
        <li class="cp-l1"><span>This piece</span><b>${esc(p.title)}</b><p>${esc(p.target)}</p></li>
      </ol>`;
    $("#cpMood").innerHTML = `
      <div class="cp-board">
        ${p.frames.map(([src, cap], i) => `<figure class="cp-fr cp-fr${i}" style="--a:${p.palette[i % 4]};--b:${p.palette[(i + 1) % 4]}">${src ? `<img src="${DATA.img}${src}${DATA.ext || ".webp"}" alt="${esc(cap)}" loading="lazy">` : ""}<span>${String(i + 1).padStart(2, "0")}</span><figcaption>${esc(cap)}</figcaption></figure>`).join("")}
        <div class="cp-pal">${p.palette.map((h) => `<i style="background:${h}"><span>${h}</span></i>`).join("")}</div>
        <div class="cp-words">${p.mood.map((w) => `<em>${esc(w)}</em>`).join("")}</div>
        <div class="cp-type"><b>Aa</b></div>
      </div>
      <ul class="cp-refs"><li class="cp-label">References I sent</li>${p.refs.map((l) => `<li><a href="${l.u}" target="_blank" rel="noopener">${esc(l.t)} ↗</a></li>`).join("")}</ul>`;
    $("#cpScript").innerHTML = `
      <div class="cp-sheet">
        <div class="cp-sheet-h"><span>${esc(DATA.client)}</span><b>“${esc(p.title)}”</b><span>${esc(p.format.split(" · ")[1] || p.format)}</span></div>
        <div class="cp-row cp-row-h"><span>${p.cols[0]}</span><span>${p.cols[1]}</span><span>${p.cols[2]}</span></div>
        ${p.script.map(([t, a, b]) => `<div class="cp-row"><span>${esc(t)}</span><span${p.rtl ? ' dir="rtl" lang="ar"' : ""}>${esc(a)}</span><span>${esc(b)}</span></div>`).join("")}
      </div>`;
    const screen = r.video
      ? `<video src="${DATA.img}${r.video}.mp4" poster="${DATA.img}${r.video}.webp" controls playsinline preload="none"></video>`
      : `${r.poster ? `<img src="${DATA.img}${r.poster}${DATA.ext || ".webp"}" alt="">` : ""}${r.link ? `<a class="cp-watch" href="${r.link}" target="_blank" rel="noopener">▶ Watch on Instagram</a>` : `<span class="cp-watch">Shot on the night</span>`}`;
    $("#cpResult").innerHTML = `
      <div class="cp-phone"><div class="cp-screen">${screen}</div></div>
      <div class="cp-metrics">
        ${r.stats.length ? r.stats.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("") : `<div><span>Status</span><b class="cp-sm">Final cut</b></div>`}
        ${r.link ? `<a class="cp-live" href="${r.link}" target="_blank" rel="noopener">See the post on @paragon.adeer ↗</a>` : ""}
      </div>`;
    root.querySelectorAll(".cp-chip").forEach((b) => b.classList.toggle("on", b.dataset.piece === state.piece));
  }
  function setCampaign(id, pieceId) {
    state.campaign = id; state.piece = pieceId || piecesOf(id)[0];
    root.querySelectorAll(".cp-camp").forEach((b) => b.classList.toggle("on", b.dataset.camp === id));
    root.querySelectorAll(".cp-chip").forEach((b) => b.classList.toggle("dim", b.dataset.c !== id));
    renderPiece();
  }
  root.addEventListener("click", (e) => {
    const cb = e.target.closest(".cp-camp"); if (cb) { setCampaign(cb.dataset.camp); return; }
    const pb = e.target.closest("button[data-piece]");
    if (pb) { const p = DATA.pieces[pb.dataset.piece]; setCampaign(p.c, pb.dataset.piece);
      if (pb.classList.contains("cp-chip")) $("#cp-piece").scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  let links = [];
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.dataset.ch === en.target.dataset.ch));
  }), { rootMargin: "-40% 0px -55% 0px" });
  function wire() {
    io.disconnect(); links = [...root.querySelectorAll(".cp-rail a")];
    root.querySelectorAll(".cp-ch").forEach((s) => io.observe(s));
    links.forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); $("#cp-" + a.dataset.ch).scrollIntoView({ behavior: "smooth", block: "start" }); }));
    setCampaign(DATA.campaigns[0].id);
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
  root.addEventListener("click", (e) => {
    const cs = e.target.closest("[data-case]");
    if (cs) { mount(+cs.dataset.case); root.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  mount(0);
})();
