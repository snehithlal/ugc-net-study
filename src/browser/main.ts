// Runs on every page and starts what that page needs.
import { base, maybe, page } from './dom.ts';
import { setUpSubjectChoice, showFinishedMarks } from './finished-marks.ts';
import { setUpFormulaTest } from './formula-test.ts';
import { setUpHome } from './home.ts';
import { setUpLessonList } from './lesson-list.ts';
import { setUpLessonPage } from './lesson/index.ts';
import { setUpMockList } from './mock-list.ts';
import { setUpNotesPage } from './notes-page.ts';
import { setUpPlan } from './plan.ts';
import { setUpProgressPage } from './progress-page.ts';
import { setUpQuestionCards } from './question-cards.ts';
import { setUpQuizPage } from './quiz/index.ts';
import { setUpRevision } from './revise.ts';
import { setUpSearch } from './search.ts';
import { progress, save } from './store.ts';
import { setUpTheme } from './theme.ts';
import { setUpWordFilter, setUpWordMeanings } from './word-meanings.ts';

// Every page
setUpTheme();
setUpQuestionCards();
showFinishedMarks();
setUpSubjectChoice((id) => {
  progress.subject = id;
  save();
});
setUpWordMeanings();

// One page each. The name comes from <Layout page="...">, the element tells pages with the same name apart.
const lesson = maybe('.topic');
if (lesson) setUpLessonPage(lesson);
if (page === 'learn' && maybe('.topics')) setUpLessonList();
if (page === 'home') setUpHome();
if (page === 'practice' && maybe('#quiz')) setUpQuizPage();
if (page === 'practice' && maybe('.mocks')) setUpMockList();
if (page === 'revise') setUpRevision();
if (page === 'notes') setUpNotesPage();
if (page === 'search') setUpSearch();
if (page === 'plan') setUpPlan();
if (page === 'progress') setUpProgressPage();
setUpWordFilter();
setUpFormulaTest();

// The site works without internet after the first visit. The file is written by scripts/offline.ts.
if (import.meta.env.PROD && 'serviceWorker' in navigator)
  navigator.serviceWorker.register(`${base}sw.js`).catch(() => {});
