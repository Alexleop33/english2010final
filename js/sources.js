/* Annotated bibliography data, copied word for word from content/portfolio.md.
 * Text fields hold pre-escaped HTML (only <em>, <strong>, and <a> tags), so main.js
 * can use innerHTML safely: this data is local and trusted, never user input.
 * Kept as a JS file, not JSON + fetch(), because browsers block fetch() on file:// URLs. */

const SOURCES = [
  {
    "id": "abel",
    "name": "Abel et al.",
    "placement": "neutral",
    "newSinceMap": false,
    "url": "https://libertystreeteconomics.newyorkfed.org/2025/09/are-businesses-scaling-back-hiring-due-to-ai/",
    "citation": "Abel, Jaison R., et al. \"Are Businesses Scaling Back Hiring Due to AI?\" <em>Liberty Street Economics</em>, Federal Reserve Bank of New York, 4 Sept. 2025, <a href=\"https://libertystreeteconomics.newyorkfed.org/2025/09/are-businesses-scaling-back-hiring-due-to-ai/\">https://libertystreeteconomics.newyorkfed.org/2025/09/are-businesses-scaling-back-hiring-due-to-ai/</a>.",
    "summary": "More firms around New York are using A.I., and that is growing fast (40% of service firms, up from 25% a year before); however, very few have laid anyone off because of it so far, and retraining the workers they already have is a lot more common than layoffs. About 12% of the service firms using A.I. said they hired fewer people because of it. The authors do expect hiring cutbacks and layoffs from A.I. to grow, mainly for jobs that require a college degree.",
    "placementText": "Neutral, few layoffs so far but the authors expect more hiring cuts.",
    "credibility": "Written by researchers at the New York Fed who use the bank's own surveys of businesses."
  },
  {
    "id": "acemoglu",
    "name": "Acemoglu et al.",
    "placement": "negative",
    "newSinceMap": true,
    "url": "https://researchonline.lse.ac.uk/id/eprint/113325/",
    "citation": "Acemoglu, Daron, et al. \"Artificial Intelligence and Jobs: Evidence from Online Vacancies.\" <em>Journal of Labor Economics</em>, vol. 40, no. S1, 2022, pp. S293–S340. <em>LSE Research Online</em>, <a href=\"https://researchonline.lse.ac.uk/id/eprint/113325/\">https://researchonline.lse.ac.uk/id/eprint/113325/</a>.",
    "summary": "The authors looked at almost every online job posting in the U.S. starting in 2010. Workplaces whose tasks lined up with what A.I. can do hired more A.I. workers; however, at the same time they hired fewer people for non-A.I. jobs and changed the skills they asked for. These effects showed up inside individual workplaces but were still too small to see in the totals for whole occupations or industries.",
    "placementText": "Negative, workplaces exposed to A.I. hire fewer people for other jobs, but it doesn't show up in the totals yet.",
    "credibility": "Peer-reviewed in the <em>Journal of Labor Economics</em> and written by well-known economists from MIT and the London School of Economics, and Acemoglu won the 2024 Nobel Prize in economics. The data stops in 2018, before ChatGPT. The journal version costs money, but the accepted version is free on LSE's website."
  },
  {
    "id": "pwc",
    "name": "PwC",
    "placement": "positive",
    "newSinceMap": false,
    "url": "https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html",
    "citation": "\"AI Linked to a Fourfold Increase in Productivity Growth and 56% Wage Premium, While Jobs Grow Even in the Most Easily Automated Roles: PwC Global AI Jobs Barometer.\" <em>PwC</em>, 3 June 2025, <a href=\"https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html\">https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html</a>.",
    "summary": "PwC says A.I. is making workers more valuable instead of replacing them. It looked at close to a billion job ads and found that productivity growth in the industries most exposed to A.I. almost quadrupled (7% to 27%), workers with A.I. skills earn a 56% wage premium, and jobs are growing even in roles that are easy to automate, although slower than in less exposed jobs (38% compared to 65%). The main warning is that the skills employers want are changing 66% faster in these jobs.",
    "placementText": "Positive, it says A.I. is making workers more valuable.",
    "credibility": "PwC is one of the biggest accounting and consulting firms in the world and it looked at close to a billion job ads. However, PwC sells A.I. consulting, so it has a reason to make A.I. look good, and this is a press release, not a peer-reviewed study."
  },
  {
    "id": "babina",
    "name": "Babina et al.",
    "placement": "positive",
    "newSinceMap": true,
    "url": "https://doi.org/10.1016/j.jfineco.2023.103745",
    "citation": "Babina, Tania, et al. \"Artificial Intelligence, Firm Growth, and Product Innovation.\" <em>Journal of Financial Economics</em>, vol. 151, 2024, article 103745, <a href=\"https://doi.org/10.1016/j.jfineco.2023.103745\">https://doi.org/10.1016/j.jfineco.2023.103745</a>.",
    "summary": "The authors measured how much U.S. companies invested in A.I. by tracking how many A.I.-skilled workers they hired from 2010 to 2018. Companies that invested more grew faster in sales, jobs, and market value, about 2% more growth per year in sales and jobs for a one-standard-deviation increase in A.I. investment. The growth came mostly from new and better products instead of cutting costs, and industries got more concentrated as these companies grew.",
    "placementText": "Positive, companies that invest in A.I. grow and hire more people.",
    "credibility": "Peer-reviewed in the <em>Journal of Financial Economics</em>, which is a top finance journal, and it is free to read. The data is from before ChatGPT and measures A.I. through hiring instead of direct spending."
  },
  {
    "id": "brynjolfsson",
    "name": "Brynjolfsson et al.",
    "placement": "positive",
    "newSinceMap": true,
    "url": "https://doi.org/10.1093/qje/qjae044",
    "citation": "Brynjolfsson, Erik, et al. \"Generative AI at Work.\" <em>The Quarterly Journal of Economics</em>, vol. 140, no. 2, 2025, pp. 889–942, <a href=\"https://doi.org/10.1093/qje/qjae044\">https://doi.org/10.1093/qje/qjae044</a>.",
    "summary": "The authors studied 5,172 customer support agents at a software company while an A.I. chat assistant was rolled out. Agents with the tool resolved about 15% more issues per hour on average. Newer and lower-skilled agents got faster and better; however, the most experienced agents only got a little faster and their quality dropped slightly.",
    "placementText": "Positive, A.I. makes workers more productive, especially newer ones.",
    "credibility": "Peer-reviewed in <em>The Quarterly Journal of Economics</em>, one of the top economics journals, and it is free to read. Brynjolfsson runs Stanford's Digital Economy Lab. It only covers one company and one type of job, and the 14% and 34% numbers people quote come from the 2023 working paper, not this version."
  },
  {
    "id": "cerullo",
    "name": "Cerullo",
    "placement": "negative",
    "newSinceMap": false,
    "url": "https://www.cbsnews.com/news/ai-layoffs-hiring-entry-level-workers/",
    "citation": "Cerullo, Megan. \"AI Job Cuts Are Rising, but Experts Say Layoffs Are Only Part of the Story.\" <em>CBS News</em>, 22 May 2026, <a href=\"https://www.cbsnews.com/news/ai-layoffs-hiring-entry-level-workers/\">https://www.cbsnews.com/news/ai-layoffs-hiring-entry-level-workers/</a>.",
    "summary": "Cerullo says layoffs are only part of how A.I. is affecting jobs. Companies have announced nearly 50,000 cuts related to A.I. in 2026; however, the economists she talks to say the bigger effect is that companies are hiring less, and that hits entry-level roles the most since they are easier to automate than senior ones.",
    "placementText": "Negative, A.I. job cuts are rising and companies are hiring less.",
    "credibility": "CBS News is a major national news outlet and Cerullo uses layoff numbers and talks to economists."
  },
  {
    "id": "dizikes",
    "name": "Dizikes",
    "placement": "negative",
    "newSinceMap": false,
    "url": "https://news.mit.edu/2024/what-do-we-know-about-economics-ai-1206",
    "citation": "Dizikes, Peter. \"What Do We Know about the Economics of AI?\" <em>MIT News</em>, Massachusetts Institute of Technology, 6 Dec. 2024, <a href=\"https://news.mit.edu/2024/what-do-we-know-about-economics-ai-1206\">https://news.mit.edu/2024/what-do-we-know-about-economics-ai-1206</a>.",
    "summary": "This article covers MIT economist Daron Acemoglu's argument that the economic payoff from A.I. will be a lot smaller than the hype suggests, and he estimates it will add only about 1.1 to 1.6 percent to U.S. GDP over ten years. He thinks companies are using A.I. too much to replace workers and not enough to make them more productive, and he wants a slower and more careful rollout.",
    "placementText": "Negative, Acemoglu says companies use A.I. too much to replace workers.",
    "credibility": "Comes from MIT's own news office and covers the work of Daron Acemoglu, an economist who won a Nobel Prize."
  },
  {
    "id": "wef",
    "name": "World Economic Forum",
    "placement": "positive",
    "newSinceMap": false,
    "url": "https://www.weforum.org/media/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/",
    "citation": "\"Future of Jobs Report 2025: 78 Million New Job Opportunities by 2030 but Urgent Upskilling Needed to Prepare Workforces.\" <em>World Economic Forum</em>, 8 Jan. 2025, <a href=\"https://www.weforum.org/media/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/\">https://www.weforum.org/media/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/</a>.",
    "summary": "The World Economic Forum says A.I. and other trends will create more jobs than they destroy, and it projects 170 million new jobs and 92 million displaced by 2030. The problem it sees is with skills because nearly 40% of job skills are expected to change, so a lot of workers will need retraining to keep up.",
    "placementText": "Positive, it expects A.I. and other trends to create more jobs than they destroy.",
    "credibility": "The World Economic Forum is an international organization and its report uses data from more than 1,000 companies."
  },
  {
    "id": "gaines",
    "name": "Gaines",
    "placement": "neutral",
    "newSinceMap": false,
    "url": "https://www.npr.org/2026/08/18/nx-s1-5910677/recent-college-graduates-employment-job-artificial-intelligence",
    "citation": "Gaines, Lee V. \"Many Recent Grads Say AI Is Making It Harder to Get a Job. Economists Aren't So Sure.\" <em>NPR</em>, 18 Aug. 2026, <a href=\"https://www.npr.org/2026/08/18/nx-s1-5910677/recent-college-graduates-employment-job-artificial-intelligence\">https://www.npr.org/2026/08/18/nx-s1-5910677/recent-college-graduates-employment-job-artificial-intelligence</a>.",
    "summary": "Gaines shows that economists do not agree on whether A.I. is the reason recent college graduates are struggling to find jobs. Erik Brynjolfsson at Stanford says the evidence that A.I. is hurting entry-level work is building; however, David Deming at Harvard says the drop in junior hiring started before ChatGPT and blames remote work. The graduates end up more certain that A.I. is to blame than the economists are.",
    "placementText": "Neutral, economists disagree on whether A.I. is why new grads can't find work.",
    "credibility": "NPR is a nonprofit news organization and Gaines quotes economists on both sides."
  },
  {
    "id": "hui-reshef",
    "name": "Hui and Reshef",
    "placement": "negative",
    "newSinceMap": true,
    "url": "https://www.brookings.edu/articles/is-generative-ai-a-job-killer-evidence-from-the-freelance-market/",
    "citation": "Hui, Xiang, and Oren Reshef. \"Is Generative AI a Job Killer? Evidence from the Freelance Market.\" <em>Brookings</em>, 8 July 2025, <a href=\"https://www.brookings.edu/articles/is-generative-ai-a-job-killer-evidence-from-the-freelance-market/\">https://www.brookings.edu/articles/is-generative-ai-a-job-killer-evidence-from-the-freelance-market/</a>.",
    "summary": "The authors explain their own study of freelancers on a big online platform after ChatGPT and image generators came out. Freelancers in the jobs most exposed to A.I. got about 2% fewer contracts and made about 5% less. The drop was especially bad for experienced freelancers with higher-priced, higher-quality work, since A.I. lets less experienced freelancers make work that comes close to theirs.",
    "placementText": "Negative, A.I. is taking freelance work, even from the best freelancers.",
    "credibility": "Written by the researchers themselves, who are professors at Washington University in St. Louis, and it summarizes their peer-reviewed study in <em>Organization Science</em>. I used this article because the journal version isn't free. Brookings is a nonprofit research group."
  },
  {
    "id": "humlum-vestergaard",
    "name": "Humlum and Vestergaard",
    "placement": "negative",
    "newSinceMap": false,
    "url": "https://doi.org/10.1073/pnas.2414972121",
    "citation": "Humlum, Anders, and Emilie Vestergaard. \"The Unequal Adoption of ChatGPT Exacerbates Existing Inequalities among Workers.\" <em>Proceedings of the National Academy of Sciences</em>, vol. 122, no. 1, 2025, e2414972121, <a href=\"https://doi.org/10.1073/pnas.2414972121\">https://doi.org/10.1073/pnas.2414972121</a>.",
    "summary": "This peer-reviewed study says ChatGPT is making the gaps between workers bigger. The authors surveyed 18,000 Danish workers and found that women were 16 percentage points less likely to use it for work, and the people who did use it were already earning slightly more before it existed. The authors say employer restrictions and a lack of training keep a lot of workers from using it.",
    "placementText": "Negative, it says ChatGPT is widening the gaps between workers.",
    "credibility": "Published in PNAS, a peer-reviewed science journal, and it backs up its survey with official Danish records."
  },
  {
    "id": "kinder",
    "name": "Kinder et al.",
    "placement": "neutral",
    "newSinceMap": false,
    "url": "https://www.brookings.edu/articles/new-data-show-no-ai-jobs-apocalypse-for-now/",
    "citation": "Kinder, Molly, et al. \"New Data Show No AI Jobs Apocalypse—for Now.\" <em>Brookings</em>, 1 Oct. 2025, <a href=\"https://www.brookings.edu/articles/new-data-show-no-ai-jobs-apocalypse-for-now/\">https://www.brookings.edu/articles/new-data-show-no-ai-jobs-apocalypse-for-now/</a>.",
    "summary": "The authors say A.I. has not disrupted the overall job market so far. In the 33 months since ChatGPT launched, the share of workers in jobs with high, medium, and low A.I. exposure stayed steady, and unemployment did not shift toward the more exposed jobs. They do say this could change, and smaller effects, like the ones on early-career workers, might not show up in their data.",
    "placementText": "Neutral, it finds A.I. has not changed the job market much yet.",
    "credibility": "Brookings is a nonprofit research group and the authors admit what their data could miss."
  },
  {
    "id": "mcclain-park",
    "name": "McClain and Park",
    "placement": "negative",
    "newSinceMap": false,
    "url": "https://www.pewresearch.org/short-reads/2026/08/18/young-adults-in-the-us-are-increasingly-wary-of-ai-concerned-it-will-take-jobs/",
    "citation": "McClain, Colleen, and Eugenie Park. \"Young Adults in the U.S. Are Increasingly Wary of AI, Concerned It Will Take Jobs.\" <em>Pew Research Center</em>, 18 Aug. 2026, <a href=\"https://www.pewresearch.org/short-reads/2026/08/18/young-adults-in-the-us-are-increasingly-wary-of-ai-concerned-it-will-take-jobs/\">https://www.pewresearch.org/short-reads/2026/08/18/young-adults-in-the-us-are-increasingly-wary-of-ai-concerned-it-will-take-jobs/</a>.",
    "summary": "This Pew survey shows young adults are a lot more worried about A.I. than they used to be. Now 55% of adults under 30 are more concerned than excited, which is up from 31% in 2021, and most of them (73%) expect A.I. to lead to fewer jobs in the U.S. over the next 20 years.",
    "placementText": "Negative, most young adults expect A.I. to mean fewer jobs.",
    "credibility": "Pew is a nonpartisan polling organization that shows how its surveys are done."
  },
  {
    "id": "ozkan-sullivan",
    "name": "Ozkan and Sullivan",
    "placement": "negative",
    "newSinceMap": false,
    "url": "https://www.stlouisfed.org/on-the-economy/2025/aug/is-ai-contributing-unemployment-evidence-occupational-variation",
    "citation": "Ozkan, Serdar, and Nicholas Sullivan. \"Is AI Contributing to Rising Unemployment? Evidence from Occupational Variation.\" <em>On the Economy Blog</em>, Federal Reserve Bank of St. Louis, 26 Aug. 2025, <a href=\"https://www.stlouisfed.org/on-the-economy/2025/aug/is-ai-contributing-unemployment-evidence-occupational-variation\">https://www.stlouisfed.org/on-the-economy/2025/aug/is-ai-contributing-unemployment-evidence-occupational-variation</a>.",
    "summary": "The authors say A.I. may be part of why unemployment is rising, since occupations more exposed to A.I. saw bigger unemployment increases between 2022 and 2025. They are careful to say this is a correlation and not proof, because higher interest rates and economic uncertainty could explain it too.",
    "placementText": "Negative, jobs more exposed to A.I. saw bigger rises in unemployment.",
    "credibility": "Written by researchers at the St. Louis Fed who admit their finding is only a correlation."
  }
];
