import { Section, Prose, Stats, Table, Quote, Figure } from "@/components/case/blocks";
import type { CaseStudy, Rundown } from "./types";
import { withBase } from "@/lib/base";

// Unlisted: written for /grad. Facts come from the team's final interview report (SI 303, group 13.2, March 2026),
// her own reflection on her three interviews (March 9, 2026), the team's recruitment and interview guide document,
// the team's usability test report (April 26, 2026) and the pilot coding board in FigJam.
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

function Body() {
  return (
    <>
      <Section id="overview" title="An interview study of how students handle stress, and where a meditation app fits">
        <Prose>
          <p>
            Headspace is a phone app for guided meditation and mindfulness. The app depends on people coming back often
            enough to form a routine. Our starting premise was that students download a wellness app in a stressful
            moment and stop opening the app before a routine forms.
          </p>
          <p>
            This was a group project for SI 303, a qualitative research class at the University of Michigan, in
            winter 2026. We were a team of four. The project had two parts. First we wrote an interview guide,
            interviewed students and recent graduates, sorted what we heard on a shared affinity board, and wrote
            three findings with a recommendation for each. Then we watched twelve people try nine tasks in the app
            and wrote four more findings. I conducted three of the interviews and ran three of the test sessions.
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
            We broke that question into four smaller ones. How do students recognise when they are stressed? What
            influences their decisions about self-care? What makes a digital tool stick or fail in their daily lives?
            What gets in the way of doing self-care consistently?
          </p>
          <p>
            Our instructor&apos;s comments on the first draft of the recruitment plan changed the plan. One comment
            pointed out that our screener, the short survey that decides who qualifies, never asked about Headspace,
            so we had no way to tell who was a current user. Another noted that the file name of our consent form
            gave away the product we were studying.
          </p>
        </Prose>
      </Section>

      <Section id="method" title="We interviewed people who were not using Headspace">
        <Prose>
          <p>
            We recruited college students and recent graduates aged 18 to 26 who were managing several demands at
            once: school, work, relationships. We screened out current Headspace users so that loyalty to the app
            would not colour the answers. Each interview followed a shared guide and was recorded with consent.
          </p>
          <p>
            Afterwards we broke the notes into single observations, grouped them on an affinity board, a wall of
            notes sorted by theme, and coded the transcripts. The patterns became a persona, a composite character
            who stands in for the group: a first-generation student whose stress is constant, whose self-care is
            informal, and who rarely seeks professional help because of the time involved.
          </p>
        </Prose>
        <Figure src={img("pilot-board.jpg?v=2")} alt="A FigJam board: on the right a bank of interview quotes on sticky notes, on the left the same notes grouped under seven theme labels" caption="Pilot coding board: the quote bank on the right, our first themes on the left." wide />
      </Section>

      <Section id="findings" title="Three patterns came out of the interviews">
        <Prose>
          <p>
            <strong>Students triage themselves before reaching for anything outside.</strong> They process stress
            alone first, turn to friends for moderate problems, and consider professional help or a structured tool
            only when a situation feels serious. Our reading was that someone at that point is likely to find
            professional support more effective than an app.
          </p>
        </Prose>
        <Quote by="A participant">
          My first avenue tends to be like myself, just so I can fully process how I&apos;m feeling... if I&apos;m
          still at a conflict, then I would resort to talking to someone.
        </Quote>
        <Prose>
          <p>
            <strong>Time pressure pushes structured routines out first.</strong> When a schedule fills up, students
            go for whatever is fast and works right away. Some described structured apps as one more obligation.
          </p>
          <p>
            <strong>Coping habits are found by trial and error.</strong> Students try things, keep what works for
            them personally, and build habits no one prescribed. One participant described copying habits from people they
            knew who handled stress well, after popular methods had failed them.
          </p>
        </Prose>
      </Section>

      <Section id="my-interviews" title="In my three interviews, relief in the moment and lasting change were two separate things">
        <Prose>
          <p>
            I interviewed P2, P5 and P6. All three drew a line between what helps in the moment and what changes
            anything. P2 said grounding techniques and apps alike make a person feel better for a while and leave the
            situation unchanged, and that therapy is where lasting skills come from. P6 had used Headspace and
            stopped, because the gym and music worked better for them than guided meditation, and because of
            paywalls. P5 had never tried an app or a campus service: looking for a tool felt like too much effort in
            a stressed moment.
          </p>
          <p>
            Self-care was also more reactive than I expected. P2 meditated and did yoga only while a specific problem
            lasted. P5 said that scheduling self-care made them resist doing the activity, because the routine
            started to feel forced. P6 was the exception, with a steady daily routine of gym, cooking and winding
            down.
          </p>
        </Prose>
      </Section>

      <Section id="recommendations" title="Each recommendation came with the cost of making the change">
        <Prose>
          <p>
            We wrote every recommendation in three parts: the change, the benefit we expected, and the trade-off.
          </p>
        </Prose>
        <Table
          head={["Recommendation", "Expected benefit", "Trade-off"]}
          rows={[
            ["Quick tools of one to three minutes, such as a breathing exercise or a mood check-in, with only a few to choose from", "Relief right away, and a reason to come back more often", "Short tools may make the longer meditation library look less deep"],
            ["Let new users try two or three short session types, then recommend from what they used", "Matches how students form habits, and feels less clinical than setting a goal", "Harder to build, and people may leave before finding what they like"],
            ["A home screen widget or lock screen shortcut that starts a short session with no browsing", "Fits a spare two minutes, and reminds people the app is installed", "Needs separate work on each phone platform, and frequent reminders may annoy"],
          ]}
        />
      </Section>

      <Section id="usability" title="Then we watched twelve people use the app">
        <Prose>
          <p>
            The second part was a usability test: we gave people tasks in the app and watched where they struggled.
            Twelve participants aged 19 to 24, eleven of them new to Headspace, each tried nine tasks while thinking
            aloud, which means saying what they were doing and expecting as they went. Each of the four of us ran
            three sessions of 15 to 20 minutes, in person or over Zoom. We logged every session on a shared sheet with
            a coding key for confusion, errors and abandoned tasks, then reviewed the recordings together.
          </p>
        </Prose>
        <Table
          head={["What we saw", "Severity", "What we recommended"]}
          rows={[
            ["People found content by trial and error across Home and Explore, because the categories were unclear", "High", "Group content by what the person wants, such as falling asleep, and list one piece under several goals"],
            ["The personalization task failed most often. People wanted to state and update their goals, and the control was a toggle under Notifications", "High", "A Goals and Preferences section in Profile, and a clearer name for the toggle"],
            ["Meditations, courses and music looked alike, so people opened items to learn what they were", "Medium to high", "Icons for content type, clearer tags, more visible durations, one colour per category"],
            ["Terms such as sleepcast and white noise went unexplained", "Medium", "A short description the first time someone meets a feature, which can be dismissed"],
          ]}
        />
        <Quote by="P4, after the test">
          I wish I could, like, go back and do that again. To customize your goals again.
        </Quote>
      </Section>

      <Section id="standing" title="Two reports for a hypothetical client, with recommendations untested">
        <Prose>
          <p>
            Headspace was a hypothetical client. The interview report was written in March 2026 and the usability
            report in April 2026. The usability test examined the app as Headspace ships the app today. None of our
            recommendations, from either report, was built or tested. The quotes come from our own sessions, and the
            findings describe the people we spoke to, a small group of students.
          </p>
        </Prose>
      </Section>

      <Section id="reflection" title="What I would change about how I interview">
        <Prose>
          <p>
            <strong>I learned to stay with a thread.</strong> In my first interview I followed the guide closely and
            moved on too soon. When P6 mentioned reading Substack to cope, I should have asked what they look for
            there and why that format works for them. By my third interview I was more comfortable sitting in a
            pause and asking the follow-up that came out of what the person had just said.
          </p>
          <p>
            <strong>A guide needs a way through for people with no experience of the topic.</strong> With P5, who had
            never used a wellness app, the section on digital tools could have stalled the conversation. Next time I
            would add a bridge, such as asking what an ideal support tool would look like for them.
          </p>
          <p>
            <strong>I need to ask one question at a time.</strong> In the earlier interviews I sometimes bundled two ideas into one
            question, and the participant answered only the second half.
          </p>
        </Prose>
      </Section>
    </>
  );
}

const rundown: Rundown = {
  beats: [
    {
      text: "For a qualitative research class, a team of four asked what makes a self-care habit stick or fail for a busy student, with the meditation app Headspace as a hypothetical client. We interviewed students and recent graduates who were not using the app. I conducted three interviews.",
      visual: findings,
    },
    {
      text: "Students handled stress alone first, dropped structured routines under time pressure, and found habits by trial and error. We recommended quick tools, sessions to try in place of goal-setting, and a one-tap widget.",
      visual: <Figure src={img("pilot-board.jpg?v=2")} alt="The pilot coding board: a bank of interview quotes and the first themes" caption="Pilot coding board: the quote bank on the right, our first themes on the left." wide />,
    },
    {
      text: "We then watched twelve people try nine tasks in the app and wrote four more findings. None of our recommendations was built or tested.",
    },
  ],
};

export const headspaceResearch: CaseStudy = {
  meta: {
    slug: "headspace-research",
    title: "Headspace Research",
    concept: "Find out how students handle stress day to day, and what that means for a meditation app that depends on routine.",
    role: ["User Researcher", "Team of Four"],
    cover: img("pilot-board.jpg?v=2"),
    coverRatio: "3200 / 995",
    duration: ["Winter 2026", "SI 303, University of Michigan"],
    scope: ["Interviews", "Affinity mapping", "Usability testing", "Recommendations"],
    outcome: ["Two reports", "Seven findings, recommendations untested"],
    sections,
  },
  Body,
  rundown,
};
