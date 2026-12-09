export interface SyllabusTopic {
  code: string;
  title: string;
  subtopics?: { code: string; title: string }[];
}

export interface OfficialChapterSyllabus {
  chapterNumber: string;
  title: string;
  hours: string;
  topics: SyllabusTopic[];
}

export interface EvaluationRow {
  sn: number;
  chapters: string;
  hours: number;
  marks: number;
}

export interface TutorialLabItem {
  id: string;
  title: string;
  subItems?: { code: string; title: string }[];
}

export interface ReferenceBook {
  id: number;
  title: string;
  authors: string;
}

export const CONSTRUCTION_SURVEY_SYLLABUS = {
  courseTitle: 'Civil Engineering Construction Survey',
  courseLevel: 'Elective II · GE',
  yearPart: 'Year: IV · Part II',
  lectureHours: '3 Hrs / Week',
  tutorialHours: '1 Hr / Week',
  practicalHours: '1.5 Hrs / Week',
  totalHours: '45 Hrs',
  totalMarks: 80,
  assessmentScheme: 'Averaging of three',
  objective:
    'To become familiar with civil engineering construction survey and setting out.',
  chapters: [
    {
      chapterNumber: 'Chapter 1',
      title: 'Introduction',
      hours: '3 Hrs',
      topics: [
        { code: '1.1', title: 'Basic understanding of civil engineering infrastructure' },
        { code: '1.2', title: 'Importance of construction survey' },
      ],
    },
    {
      chapterNumber: 'Chapter 2',
      title: 'Major equipments for construction survey',
      hours: '3 Hrs',
      topics: [
        { code: '2.1', title: 'Level, theodolite, total stations, GPS' },
        {
          code: '2.2',
          title: 'Rotating laser level, laser leveling and alignments equipments for construction layout',
        },
      ],
    },
    {
      chapterNumber: 'Chapter 3',
      title: 'Survey norms and standards used in:',
      hours: '3 Hrs',
      topics: [
        { code: '3.1', title: 'Building' },
        { code: '3.2', title: 'Roads and bridges' },
        { code: '3.3', title: 'Water supply and sewerage' },
        { code: '3.4', title: 'Transmission line and tower' },
        { code: '3.5', title: 'Precision' },
      ],
    },
    {
      chapterNumber: 'Chapter 4',
      title: 'Control survey for construction works',
      hours: '3 Hrs',
      topics: [
        { code: '4.1', title: 'Methods of control survey' },
        { code: '4.2', title: 'Underground control' },
        { code: '4.3', title: 'Vertical alignment' },
        { code: '4.4', title: 'Surface and underground connections' },
        { code: '4.5', title: 'Local controls' },
      ],
    },
    {
      chapterNumber: 'Chapter 5',
      title: 'Surveying for building construction',
      hours: '7.5 Hrs',
      topics: [
        { code: '5.1', title: 'Understanding of building structure' },
        { code: '5.2', title: 'Topographic survey and mapping' },
        {
          code: '5.3',
          title:
            'Methods of setting out of foundation and structures, requirement of equipments and accessories',
        },
      ],
    },
    {
      chapterNumber: 'Chapter 6',
      title: 'Highways construction',
      hours: '7.5 Hrs',
      topics: [
        { code: '6.1', title: 'Introduction to alignment' },
        { code: '6.2', title: 'Cross-drainage and road structures' },
        { code: '6.3', title: 'Network of horizontal and vertical controls' },
        {
          code: '6.4',
          title: 'Layout methods',
          subtopics: [
            { code: '6.4.1', title: 'Centre-line control' },
            { code: '6.4.2', title: 'Random control stations' },
          ],
        },
      ],
    },
    {
      chapterNumber: 'Chapter 7',
      title: 'Street constructions, railroads, culverts and bridges',
      hours: '6 Hrs',
      topics: [
        {
          code: '7.1',
          title: 'Setting out streets, railroad alignments, culverts, and bridge piers/abutments',
        },
      ],
    },
    {
      chapterNumber: 'Chapter 8',
      title: 'Alignment and setting out of:',
      hours: '9 Hrs',
      topics: [
        { code: '8.1', title: 'Sewers and pipelines' },
        { code: '8.2', title: 'Tunnels and Dams' },
      ],
    },
    {
      chapterNumber: 'Chapter 9',
      title: 'As built survey',
      hours: '3 Hrs',
      topics: [
        { code: '9.1', title: 'Verification, documentation, and as-built drawing preparation' },
      ],
    },
  ] as OfficialChapterSyllabus[],
  tutorialsAndLabs: [
    {
      id: 'lab-1',
      title: 'Prepare a report with methods of setting out, drawing and details for:',
      subItems: [
        { code: '1.1', title: 'Building' },
        { code: '1.2', title: 'Road' },
        { code: '1.3', title: 'Sewer drain' },
        { code: '1.4', title: 'Bridges' },
      ],
    },
    {
      id: 'lab-2',
      title: 'As built drawing of a building',
    },
  ] as TutorialLabItem[],
  references: [
    { id: 1, title: 'Surveying', authors: 'A. Bannister' },
    { id: 2, title: 'Elementary Surveying', authors: 'Paul R. Wolf, Russell C. Brinker' },
    { id: 3, title: 'Building Construction Handbook', authors: 'Chudley and Greeno' },
    {
      id: 4,
      title: 'Surveying Theory and Practice',
      authors: 'Raymond E. Davis, Francis S. Foote, James M. Anderson, Edward M. Mikhail',
    },
    { id: 5, title: 'Building Construction Volume II', authors: 'W.B. McKay' },
  ] as ReferenceBook[],
  evaluationScheme: [
    { sn: 1, chapters: '1–3', hours: 9, marks: 16 },
    { sn: 2, chapters: '4, 6', hours: 10.5, marks: 16 },
    { sn: 3, chapters: '5', hours: 7.5, marks: 16 },
    { sn: 4, chapters: '7, 9', hours: 9, marks: 16 },
    { sn: 5, chapters: '8', hours: 9, marks: 16 },
  ] as EvaluationRow[],
};
