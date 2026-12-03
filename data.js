/* TRACE front door: the one data file.

   The student page (index.html) and the staff page (staff.html) are both
   drawn from this file. To add, change or remove anything, edit it here and
   nowhere else, then run:  node test-data.js

   Each area has two lists:
     things  = TRACE's own tools ("Things to do")
     places  = other people's pages ("Good places to go")

   Each entry:
     name      what the student sees. Plain words. No course names.
     note      one plain line saying what you do there. Student sees it.
     url       where it goes. null means there is no web address yet.
     by        who runs it. Staff page only.
     concepts  course concept numbers. Staff page only, never on a student screen.
     who       who it is for:
                 'student'     shown on the student page
                 'with-staff'  shown on the student page with a "Do this with staff" tag
                 'staff'       staff page only (a curriculum, a reference, a referral)
                 'hold'        staff page only until someone clears it. Say why.
     why       staff-facing reason, needed for with-staff, staff and hold.
     group     optional. A short heading the student sees. Use it when an area
               shows more than five places: each group gets its own heading and
               holds five or fewer. If one place in an area has a group, every
               place shown to students in that area needs one.
     auto      result of the automated link check on the date in `autoChecked`
                 'yes' = page loaded, 'home' = only the home page was checked,
                 'blocked' = the site turns away scripts, so open it by hand,
                 'none' = no address yet
     chromebook, phone
               true once a person has opened it on a real device. All start false.

   STATUS 2026-12-03: every student note was checked against its page on
   2026-12-03 and fixed where needed, except 'Check your computer skills',
   which turns away automated readers. Still to do: open each link on a real
   Chromebook and a real phone and set chromebook and phone to true. */

var FRONT_DOOR = {
  autoChecked: '2026-12-02',

  areas: [
    {
      id: 'school',
      name: 'School',
      line: 'Classes, college and training.',
      course: 'Education and Training',
      code: 'ET',
      conceptCount: 8,
      things: [],
      places: [
        { name: 'My Next Move', note: 'Search for jobs. Or answer questions about what you like.',
          url: 'https://www.mynextmove.org', by: 'U.S. Department of Labor, O*NET',
          concepts: ['ET 1', 'ET 2'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'I Can Go to College', note: 'Learn about community college in California.',
          url: 'https://icangotocollege.com', by: 'California Community Colleges',
          concepts: ['ET 2'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Find a free class', note: 'Look for a class. Find its day, time and place.',
          url: 'https://www.sdccd.edu/students/class-search/cesearch.html', by: 'San Diego College of Continuing Education, class search',
          concepts: ['ET 3'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Steps to sign up', note: 'See the three steps to sign up for classes.',
          url: 'https://sdcce.edu/become-a-student/steps-to-enroll.html', by: 'San Diego College of Continuing Education',
          concepts: ['ET 4'], who: 'with-staff', why: 'The application itself needs an account (now CCCStart).',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Get support at college', note: 'See how to set up help for your classes.',
          url: 'https://www.sdccd.edu/departments/educational-services/dsps/how-to-access-services.aspx', by: 'San Diego Community College District, DSPS',
          concepts: ['ET 5'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Explore-Work', note: 'Short courses about work and school after high school.',
          url: 'https://explore-work.com', by: 'Explore-Work',
          concepts: ['ET 2'], who: 'hold', why: 'Guided Learning needs a free account. Decide whether students should sign up.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Six Strategies for Effective Learning', note: 'Study strategies that have evidence behind them.',
          url: 'https://www.learningscientists.org/downloadable-materials', by: 'The Learning Scientists',
          concepts: ['ET 7'], who: 'staff', why: 'Staff reference. The license forbids altering it, so a plain version would be our own writing.',
          auto: 'yes', chromebook: false, phone: false }
      ]
    },

    {
      id: 'work',
      name: 'Work',
      line: 'Get a job. Keep a job.',
      course: 'Employment Skills',
      code: 'ES',
      conceptCount: 9,
      things: [
        { name: 'Job Packet', note: 'Make your resume. Get ready to apply for jobs.',
          url: 'https://benfminer.github.io/trace-job-packet/', by: 'TRACE',
          concepts: ['ES 1'], who: 'with-staff', why: 'Staff open and save the student file.',
          auto: 'yes', chromebook: false, phone: false }
      ],
      places: [
        { name: 'Know your rights at work', note: 'Learn the rules about pay and breaks in California.',
          url: 'https://laborcenter.berkeley.edu/knowyourrights', by: 'UC Berkeley Labor Center, Workplace Readiness Week',
          concepts: ['ES 2'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'LearnFree', note: 'Free lessons on computers, email and job skills.',
          url: 'https://www.learnfree.org', by: 'LearnFree (was GCFGlobal)',
          concepts: ['ES 4', 'ES 1'], who: 'student', auto: 'home', chromebook: false, phone: false },
        { name: 'Check your computer skills', note: 'Answer some questions. See what you know and what to learn next.',
          url: 'https://www.digitalliteracyassessment.org', by: 'Northstar Digital Literacy',
          concepts: ['ES 4'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Staying Safe at Work', note: 'Six lessons on spotting and fixing hazards at work.',
          url: 'https://lohp.berkeley.edu/staying-safe-at-work', by: 'UC Berkeley LOHP with NIOSH',
          concepts: ['ES 3'], who: 'staff', why: 'A staff-led curriculum, made for workers with intellectual and developmental disabilities. The PDFs were not opened.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Youth@Work: Talking Safety, California', note: 'A workplace safety curriculum. 2014 edition, public domain.',
          url: 'https://stacks.cdc.gov/view/cdc/21792', by: 'NIOSH',
          concepts: ['ES 3'], who: 'staff', why: 'Staff-led curriculum.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Labor Commissioner minimum wage questions', note: 'The official answers on minimum wage.',
          url: 'https://www.dir.ca.gov/dlse/faq_minimumwage.htm', by: 'California Labor Commissioner',
          concepts: ['ES 2'], who: 'staff', why: 'Staff reference. Too legal for students. Re-check every January.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Legal Aid at Work', note: 'Fact sheets on worker rights.',
          url: 'https://legalaidatwork.org', by: 'Legal Aid at Work',
          concepts: ['ES 2'], who: 'staff', why: 'Staff reference.',
          auto: 'home', chromebook: false, phone: false }
      ]
    },

    {
      id: 'home',
      name: 'Living on My Own',
      line: 'Money, food and your place.',
      course: 'Independent Living Skills',
      code: 'IL',
      conceptCount: 10,
      things: [],
      places: [
        { name: 'Money in plain words', group: 'Money and your place', note: 'Short pages about money, credit and scams.',
          url: 'https://consumer.gov', by: 'Federal Trade Commission, consumer.gov',
          concepts: ['IL 7', 'IL 8', 'IL 10', 'IL 1'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Accessible Chef', group: 'Food', note: 'Recipes with a picture for each step.',
          url: 'https://accessiblechef.com', by: 'Accessible Chef (run by one person, so it could vanish)',
          concepts: ['IL 5'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'EatFresh', group: 'Food', note: 'Find quick, easy meals. Some need no cooking.',
          url: 'https://eatfresh.org', by: 'EatFresh',
          concepts: ['IL 5'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Spend Smart. Eat Smart.', group: 'Food', note: 'Plan your meals. Spend less at the store.',
          url: 'https://spendsmart.extension.iastate.edu', by: 'Iowa State University Extension',
          concepts: ['IL 6', 'IL 5'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Your rights when you rent', group: 'Money and your place', note: 'The rules for renters and landlords in California.',
          url: 'https://oag.ca.gov/tenants', by: 'California Attorney General',
          concepts: ['IL 9'], who: 'with-staff', why: 'Legal wording. Read it together.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Poison help', group: 'Money and your place', note: 'Call 1-800-222-1222 if someone swallows something unsafe. Call 911 if they cannot breathe.',
          url: 'https://calpoison.org', by: 'California Poison Control',
          concepts: ['IL 10'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Your Money, Your Goals: Focus on People with Disabilities', note: 'A money toolkit with worksheets.',
          url: 'https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/companion-guides', by: 'Consumer Financial Protection Bureau',
          concepts: ['IL 7', 'IL 8'], who: 'staff', why: 'An educator toolkit. Staff pick the worksheets.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Money Smart for Young Adults', note: 'Twelve money lessons.',
          url: 'https://www.fdic.gov/consumer-resource-center/money-smart-young-adults', by: 'FDIC',
          concepts: ['IL 7', 'IL 8'], who: 'staff', why: 'Twelve staff-led modules.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Cents and Sensibility', note: 'A money guide written for people with disabilities.',
          url: 'https://patf.us/what-we-do/financial-education', by: 'Pennsylvania Assistive Technology Foundation',
          concepts: ['IL 7', 'IL 9'], who: 'staff', why: 'A long guide. Staff pick the parts.',
          auto: 'yes', chromebook: false, phone: false }
      ]
    },

    {
      id: 'out',
      name: 'Out and About',
      line: 'Get around. Find help.',
      course: 'Community Skills',
      code: 'CS',
      conceptCount: 8,
      things: [],
      places: [
        { name: 'How to ride the bus and trolley', group: 'Getting around', note: 'Tips for your first bus or trolley ride. How to pay and get off.',
          url: 'https://www.sdmts.com/rider-info/how-ride', by: 'San Diego MTS',
          concepts: ['CS 3'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'PRONTO', group: 'Getting around', note: 'The card and app that pay for the bus and trolley.',
          url: 'https://www.ridepronto.com', by: 'San Diego MTS, PRONTO',
          concepts: ['CS 3'], who: 'with-staff', why: 'The app and the discount application need an account.',
          auto: 'yes', chromebook: false, phone: false },
        { name: '211 San Diego', group: 'Finding help', note: 'Call 2-1-1 for free help with food, housing and more.',
          url: 'https://211sandiego.org', by: '211 San Diego',
          concepts: ['CS 6', 'CS 2'], who: 'student', auto: 'blocked', chromebook: false, phone: false },
        { name: 'The library', group: 'Finding help', note: 'Get a free library card. See what the library has.',
          url: 'https://www.sandiego.gov/public-library', by: 'San Diego Public Library',
          concepts: ['CS 6', 'HR 3'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Send a letter', group: 'Getting things done', note: 'Steps to mail a letter, with pictures.',
          url: 'https://www.usps.com/ship/letters.htm', by: 'U.S. Postal Service',
          concepts: ['CS 5'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Spot a scam', group: 'Finding help', note: 'Learn the signs of a scam and what to do.',
          url: 'https://consumer.gov/scams-identity-theft', by: 'Federal Trade Commission, consumer.gov',
          concepts: ['CS 1'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Get a California ID', group: 'Getting things done', note: 'Go to a DMV office to get an ID card. See what to bring.',
          url: 'https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/identification-id-cards', by: 'California DMV',
          concepts: ['CS 6'], who: 'with-staff', why: 'Dense page. Read it together.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Volunteer', group: 'Getting things done', note: 'Find a place to help out in San Diego.',
          url: 'https://www.handsonsandiego.org', by: 'HandsOn San Diego',
          concepts: ['CS 7'], who: 'with-staff', why: 'Signing up for a project likely needs an account.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'MTS Travel Training', note: 'In-person training to ride on your own.',
          url: 'https://www.sdmts.com/rider-info/accessibility/travel-training-program', by: 'San Diego MTS',
          concepts: ['CS 3'], who: 'staff', why: 'Referral based. Staff make the referral.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Life in the USA', note: 'Plain pages about daily life and culture.',
          url: 'https://usahello.org/life-in-usa', by: 'USAHello',
          concepts: ['CS 8'], who: 'staff', why: 'Written for newcomers to the country. Staff pick what fits.',
          auto: 'yes', chromebook: false, phone: false }
      ]
    },

    {
      id: 'health',
      name: 'Health and Fun',
      line: 'Feel good. Have fun.',
      course: 'Health and Recreation',
      code: 'HR',
      conceptCount: 6,
      things: [],
      places: [
        { name: 'City sports and outings', group: 'Have fun', note: 'Sports and classes from San Diego city parks.',
          url: 'https://www.sandiego.gov/park-and-recreation/activities/trs', by: 'City of San Diego, Therapeutic Recreation Services',
          concepts: ['HR 1'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Special Olympics', group: 'Have fun', note: 'Sign up to play a sport. Ages 8 and up.',
          url: 'https://sosc.org/become-an-athlete', by: 'Special Olympics Southern California',
          concepts: ['HR 1'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Fit 5', group: 'Stay healthy and safe', note: 'A guide to exercise, food and water.',
          url: 'https://resources.specialolympics.org/health/fitness/fit-5', by: 'Special Olympics',
          concepts: ['HR 1', 'HR 4'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Free days at Balboa Park', group: 'Have fun', note: 'Free museum days for people who live in San Diego. Bring a photo ID.',
          url: 'https://balboapark.org/resident-free-days/', by: 'Balboa Park',
          concepts: ['HR 3'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Museums for All', group: 'Have fun', note: 'Free or low-cost museum tickets if you have an EBT card. Bring a photo ID.',
          url: 'https://museums4all.org', by: 'Museums for All',
          concepts: ['HR 3'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Get ready for an emergency', group: 'Stay healthy and safe', note: 'Make a plan. Pack a kit.',
          url: 'https://www.ready.gov/people-disabilities', by: 'Ready.gov',
          concepts: ['HR 6'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Alert San Diego', group: 'Stay healthy and safe', note: 'Sign up to get emergency alerts on your phone.',
          url: 'https://www.alertsandiego.org', by: 'County of San Diego',
          concepts: ['HR 6'], who: 'with-staff', why: 'Signing up asks for a phone number and address.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Health topics in easy words', note: 'Easy-to-read pages on many health topics.',
          url: 'https://medlineplus.gov/all_easytoread.html', by: 'MedlinePlus, National Library of Medicine',
          concepts: ['HR 4'], who: 'hold', why: 'Health content. Waits on review by the school nurse or a district health lead.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Caring for Your Mental Health', note: 'Ways to take care of how you feel.',
          url: 'https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health', by: 'National Institute of Mental Health',
          concepts: ['HR 2'], who: 'hold', why: 'Mental health content. Waits on a health review and a disclosure plan for staff.',
          auto: 'yes', chromebook: false, phone: false },
        { name: "It's Up to Us", note: 'Mental health help in San Diego County.',
          url: 'https://up2sd.org', by: 'County of San Diego',
          concepts: ['HR 2'], who: 'hold', why: 'Mental health content. Waits on a health review and a disclosure plan for staff.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Got Transition', note: 'Tools for moving to adult health care.',
          url: 'https://www.gottransition.org/youth-and-young-adults', by: 'Got Transition',
          concepts: ['HR 5'], who: 'hold', why: 'Health care content. Waits on a health review.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Moving to Adult Health Care', note: 'Videos and steps for seeing an adult doctor.',
          url: 'https://movingtoadulthealthcare.org', by: 'MovingtoAdultHealthCare.org',
          concepts: ['HR 5'], who: 'hold', why: 'Health care content. Waits on a health review.',
          auto: 'yes', chromebook: false, phone: false }
      ]
    },

    {
      id: 'speaking-up',
      name: 'Speaking Up',
      line: 'Say what you need. Use your vote.',
      course: 'Advocacy and Agency',
      code: 'AA',
      conceptCount: 7,
      things: [
        { name: 'Speak Up', note: 'Say what you are good at. Say what is hard. Say what helps.',
          url: 'https://benfminer.github.io/trace-speak-up/', by: 'TRACE',
          concepts: ['AA 1', 'AA 2'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Next Step', note: 'Pick a goal. Plan it. Check it.',
          url: null, by: 'TRACE',
          concepts: ['AA 1'], who: 'hold', why: 'Built, not hosted. Waits on approval of its wording.',
          auto: 'none', chromebook: false, phone: false },
        { name: 'Relationships class', note: 'The 12-week group class.',
          url: null, by: 'TRACE',
          concepts: ['AA 3'], who: 'staff', why: 'A staff-led class, not a web tool. Weeks 10 to 12 stay off any public page until approved.',
          auto: 'none', chromebook: false, phone: false }
      ],
      places: [
        { name: 'Your Vote Counts', note: 'A guide to voting in easy words. Some parts have pictures.',
          url: 'https://autisticadvocacy.org/policy/toolkits/voting', by: 'Autistic Self Advocacy Network, Easy Read edition',
          concepts: ['AA 5'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Easy Voter Guide', note: 'What is on the ballot, in plain words.',
          url: 'https://cavotes.org/easy-voter-guide', by: 'League of Women Voters of California',
          concepts: ['AA 5'], who: 'hold', why: 'Covers the November 3, 2026 election, which is over. Bring back when a guide for the next election is out.', auto: 'yes', chromebook: false, phone: false },
        { name: 'Ways to vote in San Diego', note: 'Ways to vote in San Diego, and the help you can get.',
          url: 'https://www.sdvote.com/content/rov/en/outreach/accessible-voting.html', by: 'San Diego County Registrar of Voters',
          concepts: ['AA 5'], who: 'student', auto: 'yes', chromebook: false, phone: false },
        { name: 'Sign up to vote', note: 'Register to vote in California.',
          url: 'https://registertovote.ca.gov', by: 'California Secretary of State',
          concepts: ['AA 5'], who: 'with-staff', why: 'The form asks for an ID number and personal details.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Disability Rights California, voting', note: 'Voting rights fact sheets, including conservatorship.',
          url: 'https://www.disabilityrightsca.org/resources/voting', by: 'Disability Rights California',
          concepts: ['AA 5'], who: 'staff', why: 'Staff reference for voting rights questions.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'love is respect', note: 'Healthy relationships and dating.',
          url: 'https://www.loveisrespect.org', by: 'National Domestic Violence Hotline',
          concepts: ['AA 3'], who: 'hold', why: 'Preview first. Student links for relationships wait on staff preview.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Checkology', note: 'Lessons on telling what is true online.',
          url: 'https://checkology.org', by: 'News Literacy Project',
          concepts: ['AA 6'], who: 'staff', why: 'Needs educator registration. A staff source.',
          auto: 'yes', chromebook: false, phone: false },
        { name: 'Understanding Taxes', note: 'How taxes work, and free tax help.',
          url: 'https://apps.irs.gov/app/understandingTaxes/', by: 'IRS',
          concepts: ['AA 7'], who: 'staff', why: 'Dense. A staff source.',
          auto: 'yes', chromebook: false, phone: false }
      ]
    }
  ]
};

if (typeof module !== 'undefined') module.exports = FRONT_DOOR;
