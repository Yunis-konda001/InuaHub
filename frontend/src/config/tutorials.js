// The tutorials are the different videos that are available to the users.
// Full application tutorial videos (YouTube). More will be added over time.
export const APPLICATION_TUTORIALS = [
  {
    id: 'elimisha-kakuma',
    title: 'Elimisha Kakuma — full application tutorial',
    org: 'Elimisha Kakuma',
    youtubeId: 'vjIFAsuwAzM',
    // Match scholarships that should show this video
    match: (s) => {
      const hay = `${s?.slug || ''} ${s?.name || ''} ${s?.orgName || ''}`.toLowerCase();
      return hay.includes('elimisha');
    },
  },
];

export const tutorialForScholarship = (s) => APPLICATION_TUTORIALS.find((t) => t.match(s)) || null;
