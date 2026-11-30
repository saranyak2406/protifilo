// Private, Privacy-Conscious Local Storage Analytics Utility
const STORAGE_KEY = 'saranya_portfolio_analytics_v1';

export function getAnalytics() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initialData = {
        visits: 42,
        pageViews: 128,
        resumeDownloads: 19,
        projectViews: 64,
        meetingRequests: 3,
        contactSubmissions: 5,
        topProjects: {
          'ai-travel-planner': 28,
          'ai-skin-disease-detection': 24,
          'smart-qr-equipment-management': 19,
          'ai-timetable-generator': 16,
          'manchipanulu-seva': 22,
          'mca-cricket': 14
        },
        recentEvents: [
          { type: 'Visit', label: 'Direct / Portfolio Loaded', timestamp: new Date(Date.now() - 3600000).toLocaleTimeString() },
          { type: 'Resume', label: 'PDF Download Click', timestamp: new Date(Date.now() - 7200000).toLocaleTimeString() },
          { type: 'Project', label: 'Viewed AI Travel Planner', timestamp: new Date(Date.now() - 14400000).toLocaleTimeString() }
        ]
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
      return initialData;
    }
    return JSON.parse(raw);
  } catch (e) {
    return {
      visits: 42,
      pageViews: 128,
      resumeDownloads: 19,
      projectViews: 64,
      meetingRequests: 3,
      contactSubmissions: 5,
      topProjects: {},
      recentEvents: []
    };
  }
}

export function resetAnalytics() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return getAnalytics();
  } catch (e) {
    return null;
  }
}

export function trackEvent(type, label = '') {
  try {
    const data = getAnalytics();
    if (type === 'visit') data.visits = (data.visits || 0) + 1;
    if (type === 'pageview') data.pageViews = (data.pageViews || 0) + 1;
    if (type === 'resume_download') data.resumeDownloads = (data.resumeDownloads || 0) + 1;
    if (type === 'project_view') {
      data.projectViews = (data.projectViews || 0) + 1;
      if (label) {
        data.topProjects[label] = (data.topProjects[label] || 0) + 1;
      }
    }
    if (type === 'meeting_request') data.meetingRequests = (data.meetingRequests || 0) + 1;
    if (type === 'contact_submission') data.contactSubmissions = (data.contactSubmissions || 0) + 1;

    // Append to recent events (up to 15)
    data.recentEvents = [
      { type, label, timestamp: new Date().toLocaleTimeString() },
      ...(data.recentEvents || [])
    ].slice(0, 15);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Analytics tracking error:', e);
  }
}
