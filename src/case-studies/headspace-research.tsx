import { Section, Prose, Stats, Table, Quote } from "@/components/case/blocks";
import AffinityBoard from "@/components/case/AffinityBoard";
import ScreenCallouts from "@/components/case/ScreenCallouts";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: written for /grad. Facts come from the team's final interview report (SI 303, group 13.2, March 2026),
// her own reflection on her three interviews (March 9, 2026), the team's recruitment and interview guide document,
// the team's usability test report (April 26, 2026) and the pilot coding board in FigJam.
// The app screens come from Mobbin; every note on them restates the team's reports or her own interview reflection.
// The cover and the /grad thumbnail are those same screens laid out on Headspace's orange, made for this page.
// Still hers to supply: whether those screens match the app version her participants used.
// Still hers to supply: the total number of interviews, a readable export of the final affinity diagram, whether
// teammates may be named, her own takeaways from the usability sessions, and what she wants to study next.
const img = (f: string) => withBase(`/work/headspace-research/${f}`);

const sections = [
  { id: "overview", title: "Overview" },
  { id: "question", title: "The question" },
  { id: "method", title: "Method" },
  { id: "findings", title: "Findings" },
  { id: "my-interviews", title: "My interviews" },
  { id: "recommendations", title: "Recommendations" },
  { id: "usability", title: "Usability test" },
  { id: "standing", title: "Where the study stands" },
  { id: "reflection", title: "Reflection" },
];

const SCREENS_CAPTION = "Headspace app screens from Mobbin.";

const findings = (
  <Table
    head={["What we heard", "What Headspace could change"]}
    rows={[
      ["Students sort out stress alone first, then with friends, and reach for a structured tool last", "Offer one to three minute tools that ask for no commitment"],
      ["Under time pressure, structured self-care is the first thing dropped", "A home screen widget that starts a two to three minute session in one tap"],
      ["Coping habits are found by trial and error, and advice that sounds like an instruction is distrusted", "Replace goal-setting at sign-up with a few short sessions to try"],
    ]}
  />
);

// The pilot coding board, rebuilt from the team's FigJam file: theme labels and quotes are the team's own.
// Brackets mark a word swapped in for "it", used only where the quote itself names the referent. Notes are listed
// under the theme label they sat beneath on the board.
const pilotBoard = (
  <AffinityBoard
    themes={[
      {
        label: "What’s causing their stress",
        notes: [
          { who: "P2", text: "“Things that I can’t really control, or things that I find unpredictable, like possibly my future career, things of that sort can cause me stress.”" },
          { who: "P2", text: "“I notice that I’m stressed when I resort to certain habits, like poor discipline or bad self-control when it comes to things I don’t typically struggle with.”" },
        ],
      },
      {
        label: "Prioritizing alone time and self-reflection over external help",
        notes: [
          { who: "P2", text: "“I think my first avenue tends to be myself.”" },
          { who: "P2", text: "“I have to remind myself to think rationally, affirming myself... written expression for me is the most stress-relieving thing when I have to figure out how to regulate myself.”" },
          { who: "P2", text: "“I’ve never felt like any of my stress was so dire that I needed a professional opinion.”" },
          { who: "P3", text: "“For me, managing stress often means trying to clear my mind and reduce those thoughts. If I want to avoid feeling stressed, I feel like I need to stop thinking about the sources of stress altogether.”" },
        ],
      },
      {
        label: "People get support from others when dealing with stress",
        notes: [
          { who: "P1", text: "“I learned how to rely on myself and my friends and just kind of talk it out.”" },
          { who: "P2", text: "“I think in the beginning, I resort to a more independent and introspective route... If I’m still at a conflict, I resort to talking to someone to get a second opinion.”" },
          { who: "P2", text: "“In the moment, journaling or venting to my friends tends to help the most... In the long term, things like exercising or going on walks routinely.”" },
          { who: "P3", text: "“Or maybe communicating with others who have similar experiences, as long as it’s well-managed.”" },
          { who: "P4", text: "“But I think it’s easier to feel that feeling of, you know, support and person ability from a person.”" },
        ],
      },
      {
        label: "There are mental/physical barricades to accessing professional help",
        notes: [
          { who: "P2", text: "“I do think professional help is something that should be a consistent practice if you were to seek [help]. I think that would be the most effective way to utilize [help].”" },
        ],
      },
      {
        label: "Avoidance as a stress response",
        notes: [
          { who: "P1", text: "“I want to go outside. I want to do something with my life. So I just throw my phone across the room.”" },
          { who: "P1", text: "“I definitely used it as an escape... it definitely got my mind off of things, and I found a community of people that were kind of like-minded.”" },
          { who: "P2", text: "“Going on social media... it doesn’t really serve me in the hour after. In fact, I think it tends to derail it a bit more, because I will have procrastinated or not accomplished what I attempted to do.”" },
          { who: "P2", text: "“I would feel more susceptible to falling into behaviors that are a bit destructive, like going on other apps.”" },
          { who: "P3", text: "“For me, managing stress often means trying to clear my mind and reduce those thoughts. If I want to avoid feeling stressed, I feel like I need to stop thinking about the sources of stress altogether.”" },
        ],
      },
      {
        label: "Self-care methods shift based on mood, situation, or what’s accessible",
        notes: [
          { who: "P1", text: "“Sometimes you have to be a little bit selfish to prioritize self-care... guys, I need a me day.”" },
          { who: "P2", text: "“When the sense of urgency is higher, I’ll turn to a more digital route, just because I’m able to type faster and get more thoughts down... But when I take a more traditional route, I slow down my thoughts more and feel a bit more in tune with rationalizing how I’m feeling.”" },
          { who: "P2", text: "“Maybe an intersection of traditional and digital means of journaling... some kind of product that integrates both and would allow me to, in a general traditional sense, sit down and handwrite, but also be able to do that anywhere, any time.”" },
          { who: "P3", text: "“I’ve liked writing since I was a child, so I don’t write in my journal every single day, but when my mind feels cluttered, I usually turn to journaling.”" },
        ],
      },
      {
        label: "What features keeps them using that tool",
        notes: [
          { who: "P2", text: "“The ones that are not only convenient and easy to accomplish, but also reap ample rewards are the ones that tend to stick with me.”" },
        ],
      },
    ]}
  />
);

// Two places where the interviews touch a specific screen of the app.
const interviewScreens = (
  <ScreenCallouts
    subject="Headspace app"
    caption={SCREENS_CAPTION}
    steps={[
      {
        label: "Paywall",
        src: img("app-paywall.jpg"),
        title: "P6 had used Headspace and stopped",
        note: "The gym and music worked better for them than guided meditation.",
        zoom: { scale: 1.3, at: 0.34 },
        callouts: [{ y: 0.298, text: "Paywalls were P6’s other reason" }],
        boxes: [{ x: 0.045, y: 0.279, w: 0.91, h: 0.038 }],
      },
      {
        label: "Goal-setting",
        src: img("app-goals.jpg"),
        title: "Sign-up opens with goal-setting",
        note: "Students found habits by trial and error and distrusted advice that sounded like an instruction.",
        zoom: { scale: 1.3, at: 0.42 },
        callouts: [{ y: 0.285, text: "We recommended a few short sessions to try in place of this step" }],
        boxes: [{ x: 0.1, y: 0.235, w: 0.8, h: 0.1 }],
      },
    ]}
  />
);

// The four usability findings, shown on the screens they concern.
const usabilityScreens = (
  <ScreenCallouts
    subject="Headspace app"
    caption={SCREENS_CAPTION}
    steps={[
      {
        label: "Explore",
        src: img("app-explore.jpg"),
        title: "Finding content took trial and error",
        note: "High severity. Participants went back and forth between Home and Explore.",
        callouts: [{ y: 0.234, text: "Where participants looked for a workout or focus music" }],
      },
      {
        label: "Collections",
        src: img("app-collections.jpg"),
        title: "Each piece of content had one home",
        note: "We recommended grouping by what the person wants, such as falling asleep.",
        zoom: { scale: 1.35, at: 0.46 },
        callouts: [{ y: 0.238, text: "More than 20 categories, each piece listed under one" }],
        boxes: [{ x: 0.045, y: 0.215, w: 0.5, h: 0.045 }],
      },
      {
        label: "Settings",
        src: img("app-settings.jpg"),
        title: "The personalization task failed most often",
        note: "High severity. P4, during the task: “I feel like if you just click through things and you watch a bunch of stuff, that [will] make [the app] recommend.”",
        zoom: { scale: 1.6, at: 0.49 },
        callouts: [{ y: 0.493, text: "The path to personalization goes through Notifications, the fifth row" }],
        boxes: [{ x: 0.02, y: 0.455, w: 0.96, h: 0.076 }],
      },
      {
        label: "Recommendations",
        src: img("app-notifications.jpg"),
        title: "The control was a row called Recommendations",
        note: "Many participants never reached this row. P5: “Having a preferences section or something in the account settings might be helpful.”",
        zoom: { scale: 1.8, at: 0.3 },
        callouts: [{ y: 0.266, text: "We recommended the name “Personalized content suggestions”" }],
        boxes: [{ x: 0.02, y: 0.228, w: 0.96, h: 0.076 }],
      },
      {
        label: "Content types",
        src: img("app-recent.jpg"),
        title: "Meditations, courses and music looked alike",
        note: "Medium to high severity. Participants opened items to learn what they were. We recommended an icon for each content type and more visible durations.",
        zoom: { scale: 1.7, at: 0.42 },
        callouts: [
          { y: 0.392, text: "Sleep Music here, Sleepcast elsewhere" },
          { y: 0.554, text: "The content type and the length share one small grey line" },
        ],
        boxes: [
          { x: 0.275, y: 0.379, w: 0.42, h: 0.027 },
          { x: 0.275, y: 0.541, w: 0.3, h: 0.027 },
        ],
      },
      {
        label: "Sleepcast",
        src: img("app-today.jpg"),
        title: "Terms went unexplained",
        note: "Medium severity. P4, during Task 6: “I don’t know if a sleepcast [is] a sleep story, but I’m assuming [a sleepcast is] like that.”",
        zoom: { scale: 1.8, at: 0.34 },
        callouts: [{ y: 0.327, text: "We recommended a short description the first time someone meets a feature" }],
        boxes: [{ x: 0.545, y: 0.312, w: 0.22, h: 0.03 }],
      },
    ]}
  />
);

function Body() {
  return (
    <>
      <Section id="overview" title="An interview study of how students handle stress, and where a meditation app fits">
        <Prose>
          <p>
            Headspace is a phone app for guided meditation. For SI 303, a qualitative research class at the
            University of Michigan, a team of four ran 20 sessions: eight interviews with students about stress, then twelve
            usability tests where a person tried nine tasks in the app. The interviews told us what the tests
            should focus on. I conducted three of the interviews and ran three of the test sessions.
          </p>
        </Prose>
        {findings}
        <Stats
          items={[
            { value: "4", label: "Researchers on the team" },
            { value: "3 + 3", label: "Interviews and test sessions I ran" },
            { value: "12", label: "Participants in the usability test" },
          ]}
        />
      </Section>

      <Section id="question" title="What makes a self-care habit stick or fail for a busy student?">
        <Prose>
          <p>
            Our instructor&apos;s comments on the first recruitment plan changed the plan. Our screener, the short
            survey that decides who qualifies, never asked about Headspace, and the file name of our consent form
            gave away the product we were studying.
          </p>
        </Prose>
      </Section>

      <Section id="method" title="We interviewed people who were not using Headspace">
        <Prose>
          <p>
            We recruited students and recent graduates aged 18 to 26 and screened out current Headspace users, so
            that loyalty to the app would not colour the answers. We then sorted what we heard on an affinity board,
            a wall of notes grouped by theme.
          </p>
        </Prose>
        {pilotBoard}
      </Section>

      <Section id="findings" title="Three patterns came out of the interviews">
        <Prose>
          <p>
            <strong>Students triage themselves.</strong> Alone first, friends for moderate problems, and a
            professional or a structured tool only when a situation feels serious.
          </p>
        </Prose>
        <Quote by="A participant">
          My first avenue tends to be like myself, just so I can fully process how I&apos;m feeling... if I&apos;m
          still at a conflict, then I would resort to talking to someone.
        </Quote>
        <Prose>
          <p>
            <strong>Time pressure pushes structured routines out first.</strong> Some students described structured
            apps as one more obligation.
          </p>
          <p>
            <strong>Coping habits are found by trial and error.</strong> One participant copied habits from people
            they knew who handled stress well, after popular methods had failed them.
          </p>
        </Prose>
      </Section>

      <Section id="my-interviews" title="In my three interviews, relief in the moment and lasting change were two separate things">
        <Table
          head={["Participant", "On tools", "On routine"]}
          rows={[
            ["P2", "Apps and grounding techniques help for a while. Therapy is where lasting skills come from", "Meditated and did yoga only while a specific problem lasted"],
            ["P5", "Had never tried an app or a campus service: looking for a tool felt like too much effort in a stressed moment", "Scheduling self-care made them resist the activity"],
            ["P6", "Had used Headspace and stopped", "A steady daily routine of gym, cooking and winding down"],
          ]}
        />
        {interviewScreens}
      </Section>

      <Section id="recommendations" title="Each recommendation came with the cost of making the change">
        <Table
          head={["Recommendation", "Expected benefit", "Trade-off"]}
          rows={[
            ["Quick tools of one to three minutes, such as a breathing exercise or a mood check-in", "Relief right away, and a reason to come back more often", "Short tools may make the longer meditation library look less deep"],
            ["Let new users try two or three short session types, then recommend from what they used", "Matches how students form habits", "Harder to build, and people may leave before finding what they like"],
            ["A home screen widget or lock screen shortcut that starts a short session with no browsing", "Fits a spare two minutes", "Separate work on each phone platform, and frequent reminders may annoy"],
          ]}
        />
      </Section>

      <Section id="usability" title="Then we watched twelve people use the app">
        <Prose>
          <p>
            Twelve participants aged 19 to 24, eleven of them new to Headspace, each tried nine tasks while saying
            aloud what they were doing and expecting. Each of us ran three sessions of 15 to 20 minutes. P4 had been
            interviewed earlier and came back as a tester, so P4 is the same person in both parts of this page.
          </p>
        </Prose>
        {usabilityScreens}
        <Quote by="P4, after the test">
          You have to click through so many things to, like, configure your algorithm... I wish I could, like, go
          back and [set my goals] again. To customize your goals again.
        </Quote>
      </Section>

      <Section id="standing" title="Two reports for a hypothetical client, with recommendations untested">
        <Prose>
          <p>
            Headspace was a hypothetical client. None of our recommendations was built or tested, and the findings
            describe the small group of students we spoke to.
          </p>
        </Prose>
      </Section>

      <Section id="reflection" title="What I would change about how I interview">
        <Prose>
          <p>
            <strong>I learned to stay with a thread.</strong> When P6 mentioned reading Substack to cope, I moved on
            and should have asked what they look for there. By my third interview I was more comfortable sitting in
            a pause.
          </p>
          <p>
            <strong>A guide needs a way through for people with no experience of the topic.</strong> With P5, who
            had never used a wellness app, I would add a bridge, such as asking what an ideal support tool would
            look like for them.
          </p>
          <p>
            <strong>I need to ask one question at a time.</strong> When I bundled two ideas into one question, the
            participant answered only the second half.
          </p>
          <p>
            <strong>What I want to look into next.</strong> In my interviews, relief in the moment and lasting change were
            two separate things. Can an app be designed for the lasting change, and how would a team study that over
            more than one session?
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "For a research class, a team of four asked what makes a self-care habit stick or fail for a busy student, with the meditation app Headspace as a hypothetical client. I conducted three of the eight interviews.",
      visual: pilotBoard,
    },
    {
      text: "Students handled stress alone first, dropped structured routines under time pressure, and found habits by trial and error. We recommended quick tools, sessions to try in place of goal-setting, and a one-tap widget.",
      visual: interviewScreens,
    },
    {
      text: "We then watched twelve people try nine tasks in the app and wrote four more findings. None of our recommendations was built or tested.",
      visual: usabilityScreens,
    },
  ],
};

export const headspaceResearch: CaseStudy = {
  meta: {
    slug: "headspace-research",
    title: "Headspace Research",
    concept: "Find out how students handle stress day to day, and what that means for a meditation app that depends on routine.",
    role: ["User Researcher", "Team of Four"],
    cover: img("header.jpg"),
    coverBg: "rgb(245, 125, 49)",
    coverClear: true,
    duration: ["Winter 2026", "SI 303, University of Michigan"],
    scope: ["Interviews", "Affinity mapping", "Usability testing", "Recommendations"],
    outcome: ["Two reports", "Seven findings, recommendations untested"],
    sections,
  },
  Body,
  rundown,
};
