// ── Upcoming Lectures API ────────────────────────────────────────────────────
// Deployed as a Google Apps Script web app.
// Returns the next 2–4 upcoming events from the "Shows and Lectures" calendar
// as JSON. No API key required — runs under the account owner's permissions.
//
// Deploy settings:
//   Execute as:    Me (yozevitch@gmail.com)
//   Who can access: Anyone

var CALENDAR_ID = 'q2fugn32odlpbs882q5783mv88@group.calendar.google.com';
var MAX_EVENTS  = 4;
var LOOK_AHEAD_MONTHS = 12;

function doGet() {
  try {
    var now = new Date();
    var end = new Date();
    end.setMonth(end.getMonth() + LOOK_AHEAD_MONTHS);

    var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
    var events   = calendar.getEvents(now, end);

    var upcoming = events.slice(0, MAX_EVENTS).map(function(e) {
      return {
        title:       e.getTitle(),
        start:       e.getStartTime().toISOString(),
        allDay:      e.isAllDayEvent(),
        location:    e.getLocation()    || '',
        description: e.getDescription() || ''
      };
    });

    var output = ContentService
      .createTextOutput(JSON.stringify(upcoming))
      .setMimeType(ContentService.MimeType.JSON);

    return output;

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
