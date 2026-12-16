// Name, tagline and the links shown inside the dashboard. Edit freely.
export const CONFIG = {
  name: 'Creative Direct 2027 Head Start',
  tagline: 'Know which videos sell, give every video a plan, and hand the channel off.',
  // Where /go/<unknown-code> sends people (can be overridden in Settings).
  fallbackUrl: 'https://www.youtube.com/',
  // Where the dashboard looks for a newer version, and the page that explains how to update.
  updates: {
    versionUrl: 'https://raw.githubusercontent.com/rjhelguera/2027-head-start/main/src/version.js',
    howUrl: 'https://headstart.creative-direct.com/update',
  },
  // Creative Direct — the people who made this tool. The /go codes are tracked on creative-direct.com.
  cd: {
    name: 'Creative Direct',
    site: 'https://www.creative-direct.com/',
    report: 'https://headstart.creative-direct.com/report',       // send a bug report or request
    review: 'https://creative-direct.com/go/headstart-review',   // free channel review on Creative Direct Live
    guide: 'https://creative-direct.com/go/headstart-guide',     // free guide: Turn Your Editor Into A Creative Director
    apply: 'https://creative-direct.com/go/headstart-apply',     // work with Creative Direct
    show: 'https://creative-direct.com/go/headstart-show',       // Creative Direct Live on YouTube
    aiPolicy: 'https://creative-direct.com/go/headstart-ai',
  },
  // "Outgrown this?" — the paid tool we recommend for people who want more. Shown last.
  revtrack: {
    name: 'RevTrack',
    url: 'https://getrevtrack.com/?ref=otuwodk',
    blurb: 'One-click tracking links on every video, funnel paths, comment analysis, AI video ideas, team seats and real support. Built by Ed Lawrence.',
  },
};
