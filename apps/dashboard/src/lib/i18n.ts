/**
 * Lightweight i18n — Hebrew (primary, RTL) + English. No routing-based locales:
 * the locale comes from a cookie override, falling back to the browser's
 * Accept-Language (see lib/locale.ts). The whole dictionary is small enough to
 * ship to the client via a context provider (lib/LocaleProvider).
 *
 * Hebrew is the kosher-market primary locale — keep these translations correct
 * and natural. Mark anything uncertain with a TODO for a native speaker.
 */
export type Locale = "he" | "en";
export const LOCALES: Locale[] = ["he", "en"];
export const DEFAULT_LOCALE: Locale = "he";
export const LOCALE_COOKIE = "ytc_locale";

export function isRtl(locale: Locale): boolean {
  return locale === "he";
}

export interface Dict {
  dir: "rtl" | "ltr";
  localeName: string;
  brand: string;
  nav: {
    home: string;
    enroll: string;
    review: string;
    roster: string;
    directory: string;
    staff: string;
    settings: string;
    tempPins: string;
    schedules: string;
    signOut: string;
    menu: string;
    language: string;
    logs: string;
    mcp: string;
  };
  portal: {
    /** Login-page messages for a failed portal hand-off, by code. */
    errors: Record<string, string>;
    noAccessTitle: string;
    noAccessBody: string;
    logsTitle: string;
    logsSubtitle: string;
    when: string;
    who: string;
    action: string;
    target: string;
    ip: string;
    empty: string;
    system: string;
  };
  temp: {
    filterDoor: string;
    allDoors: string;
    title: string;
    subtitle: string;
    label: string;
    labelPlaceholder: string;
    duration: string;
    door: string;
    create: string;
    creating: string;
    active: string;
    none: string;
    pin: string;
    expiresIn: string; // "{t}"
    expired: string;
    addTime: string;
    revoke: string;
    createdPin: string; // "{label}" "{pin}"
    copy: string;
    copied: string;
    customPin: string;
    customPinHint: string;
    needLabel: string;
    needDoor: string;
    badPin: string;
    createFailed: string;
    starts: string;
    ends: string;
    startsHint: string;
    endInPast: string;
    badStart: string;
    scheduled: string;
    startsAtLabel: string; // "{t}"
    mode: string;
    once: string;
    repeat: string;
    days: string;
    timeFrom: string;
    timeTo: string;
    until: string;
    dayLetters: string; // comma-separated Sun..Sat
    needDays: string;
    recurringBadge: string; // "{days} {from}-{to}"
    startNow: string;
  };
  account: {
    title: string;
    subtitle: string;
    current: string;
    newPass: string;
    confirm: string;
    change: string;
    changing: string;
    changed: string;
    wrongCurrent: string;
    mismatch: string;
    tooShort: string;
  };
  schedules: {
    title: string;
    subtitle: string;
    listTitle: string;
    none: string;
    createTitle: string;
    name: string;
    namePlaceholder: string;
    days: string;
    timeFrom: string;
    timeTo: string;
    until: string;
    create: string;
    creating: string;
    created: string; // "{name}"
    remove: string;
    confirmRemove: string;
    needName: string;
    needDays: string;
    needTime: string;
    noDoor: string;
    builtin: string;
  };
  login: {
    title: string;
    subtitle: string;
    email: string;
    password: string;
    signIn: string;
    signingIn: string;
    badCreds: string;
    invalid: string;
    footer: string;
  };
  home: {
    welcome: string; // "{name}"
    subtitle: string;
    enrolled: string;
    awaitingReview: string;
    inQueue: string;
    pushFailed: string;
    peopleOnDoor: string;
    doors: string;
    guestCodes: string;
    addTitle: string;
    addBody: string;
    reviewTitle: string;
    reviewBody: string;
    whatToDo: string;
    tempTitle: string;
    tempBody: string;
    rosterTitle: string;
    rosterBody: string;
    dirTitle: string;
    dirBody: string;
    doorStatus: string;
    doorOnline: string;
    doorOffline: string;
    doorProblem: string;
    doorProblemHelp: string;
    doorWaiting: string; // "{n}"
    waitingToSync: string; // "{n}"
    offlineSafe: string;
    offlineQueued: string;
    noDoors: string;
  };
  enroll: {
    title: string;
    subtitle: string;
    name: string;
    studentId: string;
    shiur: string;
    phone: string;
    uploadPhoto: string;
    useWebcam: string;
    takePhoto: string;
    chooseGallery: string;
    capture: string;
    preview: string;
    addPhoto: string;
    enroll: string;
    enrolling: string;
    camError: string;
    noFace: string;
    queuedTitle: string; // "{name}"
    queuedBody: string; // "{userId}"
    queuedOfflineTitle: string; // "{name}"
    queuedOfflineBody: string;
    addAnother: string;
    needPhoto: string;
    tooLarge: string;
    doorsLabel: string;
    pickDoor: string;
    groupLabel: string;
    groupNone: string;
    pinLabel: string;
    nameRequired: string;
    previewAlt: string;
  };
  staff: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    role: string;
    status: string;
    active: string;
    disabled: string;
    you: string;
    disable: string;
    enable: string;
    createTitle: string;
    tempPassword: string;
    roleStaff: string;
    roleAdmin: string;
    create: string;
    creating: string;
    exists: string;
    created: string; // "{email}"
    pwTooShort: string;
    resetPw: string;
    resetSave: string;
    newPasswordPh: string;
    resetDone: string; // "{email}"
  };
  roster: {
    title: string;
    subtitle: string;
    /** headline stats above the roster */
    statsHave: string;
    statsRemaining: string; // "{count}"
    statsComplete: string;
    chooseFile: string;
    parsing: string;
    rowsFound: string; // "{count}"
    mapping: string;
    colStudentId: string;
    idHint: string;
    colName: string;
    /** Plain "Name" — for the roster table/manual add, not the column mapper. */
    personName: string;
    colLastName: string;
    lastNameHint: string;
    colShiur: string;
    colPhone: string;
    colAliases: string;
    aliasesHint: string;
    none: string;
    preview: string;
    import: string;
    importing: string;
    back: string;
    needNameId: string;
    imported: string; // "{created}" "{updated}"
    skippedNote: string; // "{n}"
    dupIds: string; // "{n}" "{col}" "{examples}"
    dupWarn: string; // "{col}" "{distinct}" "{rows}"
    parseError: string;
    empty: string;
    needName: string;
    manualTitle: string;
    year: string;
    mId: string;
    mIdHint: string;
    mShiur: string;
    mPhone: string;
    add: string;
    adding: string;
    addedMsg: string; // "{name}"
    listTitle: string;
    statusAwaiting: string;
    statusMatched: string;
    statusEnrolled: string;
    photo: string;
    viewPhoto: string;
    noPhoto: string;
    downloadSelected: string; // "{n}"
    listEmpty: string;
    remove: string;
    search: string;
    noneSelected: string;
    noPhotos: string;
  };
  review: {
    sortLabel: string;
    sortNewest: string;
    sortOldest: string;
    firstPage: string;
    prevPage: string;
    nextPage: string;
    lastPage: string;
    title: string;
    subtitle: string;
    empty: string;
    from: string;
    candidates: string;
    approveAs: string;
    reject: string;
    approving: string;
    rejecting: string;
    otherId: string;
    otherIdPlaceholder: string;
    matchById: string;
    noFaceWarn: string;
    unusableWarn: string;
    noImageBadge: string;
    rosterMissing: string;
    approvedMsg: string; // "{name}" "{userId}"
    noCandidates: string;
    sourceDoor: string;
    sourceEmail: string;
    filterAll: string;
    filterEmail: string;
    filterDenied: string;
    nameLabel: string;
    namePlaceholder: string;
    addByName: string;
    needName: string;
    orMatchRoster: string;
    submissionAlt: string;
    updateExisting: string;
    pickRoster: string;
    pickRosterSearch: string;
    pickRosterNone: string;
    openFull: string;
    choosePhoto: string;
    usePhoto: string;
    photoInUse: string;
    updateSearch: string;
    updateBtn: string;
    updatedMsg: string;
    total: string;
    selectAll: string;
    rejectSelected: string;
  };
  /** Add a face (/add-face): the plain name + photo page that adds someone to the front door. */
  addFace: {
    title: string;
    subtitle: string;
    nameHint: string;
    photoTips: string;
    add: string;
    adding: string;
    doneTitle: string;
    doneBody: string;
    noFrontDoor: string;
  };
  directory: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    empty: string;
    name: string;
    studentId: string;
    shiur: string;
    doorId: string;
    status: string;
    repush: string;
    remove: string;
    replacePhoto: string;
    download: string;
    confirmRemove: string;
    confirmRemoveLegacy: string;
    confirmRemoveWaiting: string;
    statusDraft: string;
    statusPending: string;
    statusPushed: string;
    statusFailed: string;
    statusRemoved: string;
    viewDevice: string;
    deviceTitle: string;
    deviceSubtitle: string;
    loadingDevice: string;
    searchDevice: string;
    face: string;
    yes: string;
    no: string;
    managedHere: string;
    waitingForDoor: string;
    waitingCount: string; // "{n}"
    legacy: string;
    totalOnDoor: string; // "{n}"
    back: string;
    doorAccess: string;
    doorGrant: string;
    doorRevoke: string;
    sortNewest: string;
    sortOldest: string;
    sortNameAz: string;
    sortNameZa: string;
    refresh: string;
    syncing: string;
    edit: string;
    save: string;
    saving: string;
    editTitle: string;
    pin: string;
    group: string;
    allGroups: string;
    noDoor: string;
    noDoorShort: string;
    missingUser: string;
    justNow: string;
    minsAgo: string; // "{n}"
    hrsAgo: string; // "{n}"
    daysAgo: string; // "{n}"
  };
  settings: {
    title: string;
    subtitle: string;
    deviceTarget: string;
    scheduleDefault: string;
    pushTransport: string;
    configured: string;
    notConfigured: string;
    tunnelMode: string;
    auditTitle: string;
    auditEmpty: string;
    actor: string;
    action: string;
    target: string;
    when: string;
    system: string;
  };
  doors: {
    colDoor: string;
    colUrl: string;
    colEmail: string;
    colSnapshots: string;
    colStatus: string;
    yes: string;
    active: string;
    off: string;
    disable: string;
    enable: string;
    remove: string;
    confirmRemove: string; // "{name}"
    empty: string;
    addTitle: string;
    name: string;
    namePlaceholder: string;
    urlLabel: string;
    urlPlaceholder: string;
    webPassword: string;
    receivesEmail: string;
    pullDenied: string;
    testing: string;
    addDoor: string;
    invalid: string;
    loginFailed: string;
    unreachable: string;
    badPassword: string;
    locked: string;
    added: string; // "{name}"
  };
  mcp: {
    title: string;
    subtitle: string;
    name: string;
    namePh: string;
    perms: string;
    permView: string;
    permEnroll: string;
    doors: string;
    allDoors: string;
    create: string;
    creating: string;
    createTitle: string;
    tokenOnce: string;
    copy: string;
    copied: string;
    lastUsed: string;
    never: string;
    created: string;
    revoke: string;
    revoked: string;
    active: string;
    none: string;
    noDoors: string;
    endpoint: string;
  };
  common: {
    comingSoon: string;
    error: string;
    noPermission: string;
  };
}

const en: Dict = {
  dir: "ltr",
  localeName: "English",
  brand: "YTC Entry",
  nav: {
    home: "Home",
    enroll: "Add Person",
    review: "Review Queue",
    roster: "Roster",
    directory: "Directory",
    staff: "Staff",
    settings: "Settings",
    tempPins: "Temp PINs",
    schedules: "Schedules",
    signOut: "Sign out",
    menu: "Menu",
    language: "Language",
    logs: "Activity Log",
    mcp: "MCP tokens",
  },
  temp: {
    filterDoor: "Filter by door",
    allDoors: "All doors",
    title: "Temporary PINs",
    subtitle: "Guest access codes that auto-expire — no face needed.",
    label: "Who is it for?",
    labelPlaceholder: "e.g. Plumber",
    duration: "Lasts for",
    door: "Door",
    create: "Create PIN",
    creating: "Creating…",
    active: "Active PINs",
    none: "No active temporary PINs.",
    pin: "PIN",
    expiresIn: "Expires in {t}",
    expired: "Expiring…",
    addTime: "+12h",
    revoke: "Revoke",
    createdPin: "{label}: PIN {pin}",
    copy: "Copy",
    copied: "Copied!",
    customPin: "Choose the code (optional)",
    customPinHint: "4–6 digits. Leave blank for a random code.",
    needLabel: "Enter who it's for.",
    needDoor: "Pick a door.",
    badPin: "The code must be 4–6 digits.",
    createFailed: "Couldn't create the code.",
    starts: "Starts",
    ends: "Ends",
    startsHint: "Leave blank to start now.",
    endInPast: "Pick an end time in the future.",
    badStart: "The start must be before the end.",
    scheduled: "Scheduled",
    startsAtLabel: "Starts {t}",
    mode: "When",
    once: "One-time",
    repeat: "Repeating",
    days: "Days",
    timeFrom: "From",
    timeTo: "To",
    until: "Until",
    dayLetters: "S,M,T,W,T,F,S",
    needDays: "Pick at least one day.",
    recurringBadge: "{days} {from}–{to}",
    startNow: "Start now",
  },
  account: {
    title: "Your account",
    subtitle: "Change your password.",
    current: "Current password",
    newPass: "New password",
    confirm: "Confirm new password",
    change: "Change password",
    changing: "Saving…",
    changed: "Password changed.",
    wrongCurrent: "Current password is incorrect.",
    mismatch: "The new passwords don't match.",
    tooShort: "Use at least 8 characters.",
  },
  schedules: {
    title: "Access schedules",
    subtitle: "Time windows that control when a group can enter the door.",
    listTitle: "Schedules",
    none: "No schedules yet.",
    createTitle: "New schedule",
    name: "Name",
    namePlaceholder: "e.g. Cleaning crew",
    days: "Days",
    timeFrom: "From",
    timeTo: "To",
    until: "Until (optional)",
    create: "Create schedule",
    creating: "Creating…",
    created: "Created {name}.",
    remove: "Remove",
    confirmRemove: "Remove this schedule?",
    needName: "Enter a name.",
    needDays: "Pick at least one day.",
    needTime: "Enter a valid time window.",
    noDoor: "No door configured.",
    builtin: "Built-in",
  },
  portal: {
    errors: {
      portal_missing_token: "The portal sign-in link was incomplete. Open Door Access from the portal again.",
      portal_not_configured: "Portal sign-in isn't set up on this site yet. Ask IT.",
      portal_expired: "The portal sign-in link expired. Open Door Access from the portal again.",
      portal_invalid_token: "The portal sign-in link wasn't valid. Open Door Access from the portal again.",
      portal_bad_claims: "The portal didn't send a usable account. Ask IT.",
      portal_reused: "That portal sign-in link was already used. Open Door Access from the portal again.",
      portal_disabled: "Your login on this site is switched off. Ask the office admin.",
      portal_error: "Portal sign-in failed. Please try again.",
    },
    noAccessTitle: "No access to this page",
    noAccessBody: "Your account doesn't include this part of Door Access. Ask an admin to add the permission in the portal.",
    logsTitle: "Activity Log",
    logsSubtitle: "Every change and sign-in: who, when, from where, and what.",
    when: "When",
    who: "Who",
    action: "Action",
    target: "What",
    ip: "IP",
    empty: "Nothing logged yet.",
    system: "system",
  },
  login: {
    title: "YTC Entry",
    subtitle: "Face enrollment dashboard",
    email: "Email",
    password: "Password",
    signIn: "Sign in",
    signingIn: "Signing in…",
    badCreds: "Wrong email or password, or login disabled.",
    invalid: "Enter a valid email and password.",
    footer: "Logins are issued by IT. Contact the office admin for access.",
  },
  home: {
    welcome: "Welcome, {name}",
    subtitle:
      "Enroll talmidim on the door reader — upload a photo or approve an emailed one.",
    enrolled: "Enrolled on door",
    awaitingReview: "Awaiting review",
    inQueue: "In push queue",
    pushFailed: "Push failed",
    peopleOnDoor: "People on the door",
    doors: "Doors",
    guestCodes: "Active guest codes",
    addTitle: "Add a person",
    addBody: "Type a name, snap or upload a photo, and send them to the door.",
    reviewTitle: "Review photos",
    reviewBody:
      "Approve incoming photos (emailed or denied door scans) and add them to the door.",
    whatToDo: "What would you like to do?",
    tempTitle: "Make a guest code",
    tempBody: "Create a temporary entry code that expires on its own.",
    rosterTitle: "Student list",
    rosterBody: "See who still needs a photo and add incoming students.",
    dirTitle: "Everyone on the door",
    dirBody: "Search, edit, or remove people already on the scanner.",
    doorStatus: "Door status",
    doorOnline: "Connected",
    doorOffline: "Not connected",
    doorProblem: "Needs attention",
    doorWaiting: "{n} waiting",
    waitingToSync: "{n} waiting to sync",
    offlineSafe:
      "You can still add people while a door is offline — they're saved and sent automatically once it's back.",
    offlineQueued:
      "These people are saved and will be sent to the door automatically once it's back. No need to re-add them.",
    doorProblemHelp:
      "This isn't a network outage — the door refused the login or a setting is missing. Waiting won't fix it; check the door's password in Settings.",
    noDoors: "No doors are configured yet. Add one in Settings.",
  },
  enroll: {
    title: "Add a person",
    subtitle:
      "Enter the name, then upload a photo or capture one from the webcam. We check the face and send them to the door.",
    name: "Name",
    studentId: "Student ID",
    shiur: "Shiur",
    phone: "Phone",
    uploadPhoto: "Upload photo",
    useWebcam: "Use webcam",
    takePhoto: "Take photo",
    chooseGallery: "Choose from gallery",
    capture: "Capture",
    preview: "Photo preview",
    addPhoto: "Add a photo to continue",
    enroll: "Enroll",
    enrolling: "Enrolling…",
    camError: "Couldn't open the webcam. Check browser permissions.",
    noFace: "Add a photo — upload one or capture from the webcam.",
    queuedTitle: "{name} is on the door",
    queuedBody:
      "Door ID {userId} — the face is confirmed on the scanner. They can enter now.",
    queuedOfflineTitle: "{name} is saved",
    queuedOfflineBody:
      "The door is offline right now — they'll be added to it automatically as soon as it's back online.",
    addAnother: "Add another",
    needPhoto: "Add a photo to continue",
    tooLarge: "That image is too large (max 15MB).",
    doorsLabel: "Add to which doors?",
    pickDoor: "Pick at least one door.",
    groupLabel: "Group",
    groupNone: "No group",
    pinLabel: "PIN (optional)",
    nameRequired: "Name is required.",
    previewAlt: "Photo preview",
  },
  staff: {
    title: "Staff logins",
    subtitle:
      "Create and disable logins. Passwords are set here and handed out — there is no email sign-up or reset.",
    name: "Name",
    email: "Email",
    role: "Role",
    status: "Status",
    active: "Active",
    disabled: "Disabled",
    you: "you",
    disable: "Disable",
    enable: "Enable",
    createTitle: "Create a login",
    tempPassword: "Temporary password",
    roleStaff: "Staff (enroll, upload, approve)",
    roleAdmin: "Admin (+ device, settings, logins)",
    create: "Create login",
    creating: "Creating…",
    exists: "A login with that email already exists.",
    created: "Created login for {email}.",
    pwTooShort: "Password must be at least 8 characters.",
    resetPw: "Reset password",
    resetSave: "Save",
    newPasswordPh: "New password (min 8)",
    resetDone: "Password reset for {email}.",
  },
  roster: {
    title: "Roster",
    subtitle:
      "Upload the incoming-talmid list (CSV or Excel). We match emailed photos against it.",
    statsHave: "have a photo on file",
    statsRemaining: "{count} still to come in",
    statsComplete: "Everyone on the roster has a photo.",
    chooseFile: "Choose a CSV or Excel file",
    parsing: "Reading file…",
    rowsFound: "{count} rows found. Map the columns, then import.",
    mapping: "Column mapping",
    colStudentId: "Student ID column",
    idHint: "Optional — leave as “none” unless the sheet has a truly unique ID. We'll generate one from the name.",
    colName: "Name column",
    personName: "Name",
    colLastName: "Last name column",
    lastNameHint: "Only if first and last names are in separate columns — we'll join them.",
    colShiur: "Shiur column",
    colPhone: "Phone column",
    colAliases: "Aliases column",
    aliasesHint: "Optional — comma-separated alternate spellings (Yitzchok/Yitzchak).",
    none: "— none —",
    preview: "Preview",
    import: "Import roster",
    importing: "Importing…",
    back: "Choose a different file",
    needNameId: "Map a Name column. Student ID is optional.",
    imported: "Imported: {created} added, {updated} updated.",
    skippedNote: "{n} rows skipped (blank ID or name).",
    dupIds:
      "Nothing was imported: {n} rows repeat a Student ID that an earlier row already used (e.g. {examples}). The “{col}” column isn't a unique ID — pick the right Student ID column and import again.",
    dupWarn:
      "“{col}” has only {distinct} distinct values across {rows} rows, so it can't be a Student ID. Importing would merge talmidim together.",
    parseError: "Couldn't read that file. Use CSV or .xlsx with a header row.",
    empty: "That file has no data rows.",
    needName: "Name is required.",
    manualTitle: "Add someone manually",
    year: "Year",
    mId: "Student ID (optional)",
    mIdHint: "Leave blank and we'll generate one.",
    mShiur: "Shiur",
    mPhone: "Phone",
    add: "Add to roster",
    adding: "Adding…",
    addedMsg: "Added {name}.",
    listTitle: "Roster",
    statusAwaiting: "Needs photo",
    statusMatched: "Photo received",
    statusEnrolled: "Enrolled",
    photo: "Photo",
    viewPhoto: "Open the full photo",
    noPhoto: "No photo",
    downloadSelected: "Download {n} photo(s)",
    listEmpty: "No one on the roster yet. Upload a list or add someone above.",
    remove: "Remove",
    search: "Search name or ID…",
    noneSelected: "No people selected.",
    noPhotos: "None of the selected people have a photo.",
  },
  review: {
    sortLabel: "Show",
    sortNewest: "Newest first",
    sortOldest: "Oldest first",
    firstPage: "First page",
    prevPage: "Previous page",
    nextPage: "Next page",
    lastPage: "Last page",
    title: "Review queue",
    subtitle:
      "Emailed photos matched to the roster. Approve the right person, or reject a bad photo.",
    empty: "Nothing to review right now.",
    from: "From",
    candidates: "Roster matches",
    approveAs: "Approve as",
    reject: "Reject",
    approving: "Approving…",
    rejecting: "Rejecting…",
    otherId: "Match by a different student ID",
    otherIdPlaceholder: "Student ID",
    matchById: "Approve",
    noFaceWarn: "Face check failed — review before approving.",
    unusableWarn: "Couldn't read a photo from this email.",
    noImageBadge: "No photo",
    rosterMissing: "No roster entry with that student ID.",
    approvedMsg: "Approved {name} → door ID {userId}.",
    noCandidates: "No roster matches. Enter a student ID to match.",
    sourceDoor: "Door scan",
    sourceEmail: "Email",
    filterAll: "All",
    filterEmail: "Email",
    filterDenied: "Denied scans",
    nameLabel: "Name",
    namePlaceholder: "Full name",
    addByName: "Add",
    needName: "Enter a name.",
    orMatchRoster: "or match to the roster",
    updateExisting: "Or update someone\u2019s existing photo",
    pickRoster: "Or pick from the student list",
    pickRosterSearch: "Search the student list…",
    pickRosterNone: "No match in the student list (people already enrolled are hidden).",
    openFull: "Open the full photo",
    choosePhoto: "Which one is the person?",
    usePhoto: "Use this picture",
    photoInUse: "In use",
    updateSearch: "Search a name or ID\u2026",
    updateBtn: "Use this photo",
    updatedMsg: "Updated #{id}.",
    total: "{n} waiting",
    selectAll: "Select all",
    rejectSelected: "Reject {n}",
    submissionAlt: "Submitted photo",
  },
  addFace: {
    title: "Add a face",
    subtitle: "Name and a photo of the face – they're added to the front door.",
    nameHint: "In English, as it should appear on the door",
    photoTips: "Face the camera, good light, no hat or sunglasses.",
    add: "Add to the front door",
    adding: "Adding…",
    doneTitle: "{name} was added to the front door.",
    doneBody: "Their face opens the front door now.",
    noFrontDoor: "No front door is set up. Ask the admin.",
  },
  directory: {
    title: "Directory",
    subtitle:
      "People this system enrolled on the door (automation IDs only). The 832 legacy records are not shown.",
    searchPlaceholder: "Search name or student ID…",
    empty: "No enrollees yet.",
    name: "Name",
    studentId: "Student ID",
    shiur: "Shiur",
    doorId: "Door ID",
    status: "Status",
    repush: "Re-push",
    remove: "Remove",
    replacePhoto: "Replace photo",
    download: "Download",
    confirmRemove: "Remove this person from the door?",
    confirmRemoveLegacy:
      "⚠ This is a PRE-EXISTING record, not added by this system. Deleting it from the door is permanent and could lock them out. Are you sure?",
    confirmRemoveWaiting:
      "This person was never sent to the door. Remove them and cancel the pending sync?",
    statusDraft: "Draft",
    statusPending: "Queued",
    statusPushed: "On door",
    statusFailed: "Failed",
    statusRemoved: "Removed",
    viewDevice: "All on the door →",
    deviceTitle: "Everyone on the door",
    deviceSubtitle: "The full device directory, live — legacy + this system's records.",
    loadingDevice: "Loading the door directory…",
    searchDevice: "Search name or user ID…",
    face: "Face",
    yes: "Yes",
    no: "No",
    managedHere: "Managed here",
    waitingForDoor: "Waiting for door",
    waitingCount: "{n} waiting for the door",
    legacy: "Legacy",
    totalOnDoor: "{n} people on the door",
    back: "← Back to directory",
    doorAccess: "Doors:",
    doorGrant: "Give access to this door",
    doorRevoke: "Remove from this door",
    sortNewest: "Newest first",
    sortOldest: "Oldest first",
    sortNameAz: "Name A–Z",
    sortNameZa: "Name Z–A",
    refresh: "Refresh",
    syncing: "Syncing…",
    edit: "Edit",
    save: "Save",
    saving: "Saving…",
    editTitle: "Edit person",
    pin: "PIN",
    group: "Group",
    allGroups: "All groups",
    noDoor: "No door configured. Add one in Settings.",
    noDoorShort: "No door configured.",
    missingUser: "Missing user.",
    justNow: "just now",
    minsAgo: "{n}m ago",
    hrsAgo: "{n}h ago",
    daysAgo: "{n}d ago",
  },
  settings: {
    title: "Settings",
    subtitle: "Device target, defaults, and the audit log.",
    deviceTarget: "Door target",
    scheduleDefault: "Default schedule",
    pushTransport: "Push transport",
    configured: "Configured",
    notConfigured: "Not configured",
    tunnelMode: "Cloudflare tunnel (cloud push)",
    auditTitle: "Recent activity",
    auditEmpty: "No activity yet.",
    actor: "Who",
    action: "Action",
    target: "Target",
    when: "When",
    system: "system",
  },
  doors: {
    colDoor: "Door",
    colUrl: "URL",
    colEmail: "Email",
    colSnapshots: "Snapshots",
    colStatus: "Status",
    yes: "Yes",
    active: "Active",
    off: "Off",
    disable: "Disable",
    enable: "Enable",
    remove: "Remove",
    confirmRemove: "Remove the door \"{name}\"? (Doesn't delete anyone from the device.)",
    empty: "No doors yet — add one below.",
    addTitle: "Add a door",
    name: "Name",
    namePlaceholder: "Kitchen Back Door",
    urlLabel: "Tunnel URL",
    urlPlaceholder: "https://kitchen-back.example.org",
    webPassword: "Web password",
    receivesEmail: "Receives emailed photos",
    pullDenied: "Pull denied scans",
    testing: "Testing connection…",
    addDoor: "Add door",
    invalid: "Enter a name, a valid https URL, and the web password.",
    loginFailed: "Couldn't log into that door — check the URL and password.",
    unreachable: "Couldn't reach that door. Check the address, and that the door is online.",
    badPassword: "That door answered, but refused the username and password. The web password is set on the door itself and can differ from your other doors.",
    locked: "That door is locked after repeated failed logins. Wait a few minutes, then try again.",
    added: "Added {name}.",
  },
  mcp: {
    title: "MCP tokens",
    subtitle: "Tokens that let an assistant (such as the WhatsApp bot) see the doors and add people to them. Each token can only do what you tick here.",
    name: "Name",
    namePh: "e.g. WhatsApp bot",
    perms: "Can",
    permView: "See doors and people",
    permEnroll: "Add people",
    doors: "Doors",
    allDoors: "All doors, including ones added later",
    create: "Create token",
    creating: "Creating…",
    createTitle: "New token",
    tokenOnce: "Copy this token now. It won't be shown again.",
    copy: "Copy",
    copied: "Copied",
    lastUsed: "Last used",
    never: "Never",
    created: "Created",
    revoke: "Revoke",
    revoked: "Revoked",
    active: "Active",
    none: "No tokens yet.",
    noDoors: "Pick at least one door, or all doors.",
    endpoint: "MCP server address",
  },
  common: {
    comingSoon: "Coming soon.",
    error: "Something went wrong. Please try again.",
    noPermission: "You don't have permission to do that (or not on that door).",
  },
};

const he: Dict = {
  dir: "rtl",
  localeName: "עברית",
  brand: "YTC Entry",
  nav: {
    home: "בית",
    enroll: "הוספת אדם",
    review: "תור לאישור",
    roster: "רשימת תלמידים",
    directory: "מדריך",
    staff: "צוות",
    settings: "הגדרות",
    tempPins: "קודים זמניים",
    schedules: "לוחות זמנים",
    signOut: "התנתקות",
    menu: "תפריט",
    language: "שפה",
    logs: "יומן פעילות",
    mcp: "אסימוני MCP",
  },
  temp: {
    filterDoor: "סינון לפי דלת",
    allDoors: "כל הדלתות",
    title: "קודים זמניים",
    subtitle: "קודי גישה לאורחים שפגים אוטומטית — ללא צורך בפנים.",
    label: "עבור מי?",
    labelPlaceholder: "לדוגמה: שרברב",
    duration: "תקף למשך",
    door: "דלת",
    create: "יצירת קוד",
    creating: "יוצר…",
    active: "קודים פעילים",
    none: "אין קודים זמניים פעילים.",
    pin: "קוד",
    expiresIn: "פג בעוד {t}",
    expired: "פג…",
    addTime: "‎+12 שעות",
    revoke: "ביטול",
    createdPin: "{label}: קוד {pin}",
    copy: "העתקה",
    copied: "הועתק!",
    customPin: "בחירת קוד (רשות)",
    customPinHint: "‎4–6 ספרות. השאירו ריק לקוד אקראי.",
    needLabel: "הזינו עבור מי.",
    needDoor: "בחרו דלת.",
    badPin: "‎הקוד חייב להיות 4–6 ספרות.",
    createFailed: "לא ניתן ליצור את הקוד.",
    starts: "מתחיל",
    ends: "מסתיים",
    startsHint: "השאירו ריק כדי להתחיל עכשיו.",
    endInPast: "בחרו זמן סיום בעתיד.",
    badStart: "זמן ההתחלה חייב להיות לפני הסיום.",
    scheduled: "מתוזמן",
    startsAtLabel: "מתחיל {t}",
    mode: "מתי",
    once: "חד פעמי",
    repeat: "חוזר",
    days: "ימים",
    timeFrom: "משעה",
    timeTo: "עד שעה",
    until: "עד תאריך",
    dayLetters: "א,ב,ג,ד,ה,ו,ש",
    needDays: "בחרו לפחות יום אחד.",
    recurringBadge: "{days} {from}–{to}",
    startNow: "התחל עכשיו",
  },
  account: {
    title: "החשבון שלי",
    subtitle: "שינוי הסיסמה.",
    current: "סיסמה נוכחית",
    newPass: "סיסמה חדשה",
    confirm: "אישור סיסמה חדשה",
    change: "שינוי סיסמה",
    changing: "שומר…",
    changed: "הסיסמה שונתה.",
    wrongCurrent: "הסיסמה הנוכחית שגויה.",
    mismatch: "הסיסמאות החדשות אינן תואמות.",
    tooShort: "השתמשו בלפחות 8 תווים.",
  },
  schedules: {
    title: "לוחות זמני גישה",
    subtitle: "חלונות זמן הקובעים מתי קבוצה יכולה להיכנס בדלת.",
    listTitle: "לוחות זמנים",
    none: "אין עדיין לוחות זמנים.",
    createTitle: "לוח זמנים חדש",
    name: "שם",
    namePlaceholder: "לדוגמה: צוות ניקיון",
    days: "ימים",
    timeFrom: "משעה",
    timeTo: "עד שעה",
    until: "עד תאריך (רשות)",
    create: "יצירת לוח זמנים",
    creating: "יוצר…",
    created: "{name} נוצר.",
    remove: "הסרה",
    confirmRemove: "להסיר את לוח הזמנים?",
    needName: "הזינו שם.",
    needDays: "בחרו לפחות יום אחד.",
    needTime: "הזינו חלון זמן תקין.",
    noDoor: "לא הוגדרה דלת.",
    builtin: "מובנה",
  },
  portal: {
    errors: {
      portal_missing_token: "קישור הכניסה מהפורטל לא היה שלם. פתחו שוב את בקרת הכניסה מהפורטל.",
      portal_not_configured: "הכניסה דרך הפורטל עדיין לא הוגדרה באתר הזה. פנו ל‑IT.",
      portal_expired: "פג תוקף קישור הכניסה מהפורטל. פתחו שוב את בקרת הכניסה מהפורטל.",
      portal_invalid_token: "קישור הכניסה מהפורטל אינו תקין. פתחו שוב את בקרת הכניסה מהפורטל.",
      portal_bad_claims: "הפורטל לא שלח פרטי חשבון תקינים. פנו ל‑IT.",
      portal_reused: "קישור הכניסה הזה כבר נוצל. פתחו שוב את בקרת הכניסה מהפורטל.",
      portal_disabled: "החשבון שלך באתר הזה מושבת. פנו למנהל המשרד.",
      portal_error: "הכניסה דרך הפורטל נכשלה. נסו שוב.",
    },
    noAccessTitle: "אין גישה לעמוד הזה",
    noAccessBody: "החשבון שלך אינו כולל את החלק הזה של בקרת הכניסה. בקשו ממנהל להוסיף את ההרשאה בפורטל.",
    logsTitle: "יומן פעילות",
    logsSubtitle: "כל שינוי וכל כניסה: מי, מתי, מאיפה ומה.",
    when: "מתי",
    who: "מי",
    action: "פעולה",
    target: "מה",
    ip: "IP",
    empty: "עדיין לא נרשם דבר.",
    system: "מערכת",
  },
  login: {
    title: "YTC Entry",
    subtitle: "מערכת רישום פנים",
    email: "אימייל",
    password: "סיסמה",
    signIn: "כניסה",
    signingIn: "מתחבר…",
    badCreds: "אימייל או סיסמה שגויים, או שהחשבון מושבת.",
    invalid: "יש להזין אימייל וסיסמה תקינים.",
    footer: "החשבונות מונפקים על ידי ה‑IT. לפנות למנהל המשרד לקבלת גישה.",
  },
  home: {
    welcome: "ברוך הבא, {name}",
    subtitle: "רישום תלמידים בקורא הדלת — העלאת תמונה או אישור תמונה שהתקבלה במייל.",
    enrolled: "רשומים בדלת",
    awaitingReview: "ממתינים לאישור",
    inQueue: "בתור לשליחה",
    pushFailed: "שליחה נכשלה",
    peopleOnDoor: "אנשים על הדלת",
    doors: "דלתות",
    guestCodes: "קודי אורח פעילים",
    addTitle: "הוספת אדם",
    addBody: "הקלידו שם, צלמו או העלו תמונה, ושלחו אותו לדלת.",
    reviewTitle: "אישור תמונות",
    reviewBody: "אישור תמונות נכנסות (מהמייל או סריקות שנדחו) והוספתן לדלת.",
    whatToDo: "מה תרצו לעשות?",
    tempTitle: "יצירת קוד אורח",
    tempBody: "צרו קוד כניסה זמני שפג מעצמו.",
    rosterTitle: "רשימת תלמידים",
    rosterBody: "ראו מי עדיין חסר תמונה והוסיפו תלמידים נכנסים.",
    dirTitle: "כל מי שעל הדלת",
    dirBody: "חיפוש, עריכה או הסרה של אנשים שכבר במכשיר.",
    doorStatus: "מצב הדלת",
    doorOnline: "מחוברת",
    doorOffline: "לא מחוברת",
    doorProblem: "דורשת טיפול",
    doorWaiting: "{n} ממתינים",
    waitingToSync: "{n} ממתינים לשליחה",
    offlineSafe:
      "אפשר להוסיף אנשים גם כשהדלת מנותקת — הם נשמרים ונשלחים אוטומטית כשהיא חוזרת.",
    offlineQueued:
      "האנשים האלה נשמרו ויישלחו לדלת אוטומטית כשהיא תחזור. אין צורך להוסיף אותם שוב.",
    doorProblemHelp:
      "זו אינה תקלת רשת — הדלת דחתה את ההתחברות או שחסרה הגדרה. המתנה לא תפתור זאת; בדקו את סיסמת הדלת בהגדרות.",
    noDoors: "עדיין לא הוגדרו דלתות. הוסיפו דלת בהגדרות.",
  },
  enroll: {
    title: "הוספת אדם",
    subtitle:
      "הזינו את השם, ואז העלו תמונה או צלמו מהמצלמה. אנו בודקים את הפנים ושולחים אותו לדלת.",
    name: "שם",
    studentId: "מספר תלמיד",
    shiur: "שיעור",
    phone: "טלפון",
    uploadPhoto: "העלאת תמונה",
    useWebcam: "שימוש במצלמה",
    takePhoto: "צלם תמונה",
    chooseGallery: "בחר מהגלריה",
    capture: "צילום",
    preview: "תצוגת תמונה",
    addPhoto: "הוסיפו תמונה כדי להמשיך",
    enroll: "רישום",
    enrolling: "רושם…",
    camError: "לא ניתן לפתוח את המצלמה. בדקו את הרשאות הדפדפן.",
    noFace: "הוסיפו תמונה — העלו אחת או צלמו מהמצלמה.",
    queuedTitle: "{name} נמצא בדלת",
    queuedBody: "מזהה דלת {userId} — הפנים אושרו בסורק. ניתן להיכנס עכשיו.",
    queuedOfflineTitle: "{name} נשמר",
    queuedOfflineBody:
      "הדלת לא מקוונת כרגע — האדם יתווסף אליה אוטומטית ברגע שהיא תחזור לפעול.",
    addAnother: "הוספת אדם נוסף",
    needPhoto: "הוסיפו תמונה כדי להמשיך",
    tooLarge: "התמונה גדולה מדי (עד 15MB).",
    doorsLabel: "לאילו דלתות להוסיף?",
    pickDoor: "בחרו לפחות דלת אחת.",
    groupLabel: "קבוצה",
    groupNone: "ללא קבוצה",
    pinLabel: "קוד PIN (רשות)",
    nameRequired: "יש להזין שם.",
    previewAlt: "תצוגת תמונה",
  },
  staff: {
    title: "חשבונות צוות",
    subtitle:
      "יצירה והשבתה של חשבונות. הסיסמאות נקבעות כאן ומחולקות — אין הרשמה או איפוס במייל.",
    name: "שם",
    email: "אימייל",
    role: "תפקיד",
    status: "סטטוס",
    active: "פעיל",
    disabled: "מושבת",
    you: "אתה",
    disable: "השבתה",
    enable: "הפעלה",
    createTitle: "יצירת חשבון",
    tempPassword: "סיסמה זמנית",
    roleStaff: "צוות (רישום, העלאה, אישור)",
    roleAdmin: "מנהל (+ מכשיר, הגדרות, חשבונות)",
    create: "יצירת חשבון",
    creating: "יוצר…",
    exists: "כבר קיים חשבון עם אימייל זה.",
    created: "נוצר חשבון עבור {email}.",
    pwTooShort: "הסיסמה חייבת להכיל לפחות 8 תווים.",
    resetPw: "איפוס סיסמה",
    resetSave: "שמירה",
    newPasswordPh: "סיסמה חדשה (לפחות 8)",
    resetDone: "הסיסמה אופסה עבור {email}.",
  },
  roster: {
    title: "רשימת תלמידים",
    subtitle: "העלו את רשימת התלמידים הנכנסים (CSV או Excel). נשתמש בה להתאמת תמונות מהמייל.",
    statsHave: "עם תמונה במערכת",
    statsRemaining: "עוד {count} ממתינים לתמונה",
    statsComplete: "לכל התלמידים ברשימה יש תמונה.",
    chooseFile: "בחרו קובץ CSV או Excel",
    parsing: "קורא קובץ…",
    rowsFound: "נמצאו {count} שורות. מפו את העמודות וייבאו.",
    mapping: "מיפוי עמודות",
    colStudentId: "עמודת מספר תלמיד",
    idHint: "רשות — השאירו „ללא” אלא אם יש בגיליון מזהה ייחודי אמיתי. ניצור מזהה מהשם.",
    colName: "עמודת שם",
    personName: "שם",
    colLastName: "עמודת שם משפחה",
    lastNameHint: "רק אם השם הפרטי ושם המשפחה נמצאים בעמודות נפרדות — נחבר ביניהם.",
    colShiur: "עמודת שיעור",
    colPhone: "עמודת טלפון",
    colAliases: "עמודת כינויים",
    aliasesHint: "רשות — איותים חלופיים מופרדים בפסיק (Yitzchok/Yitzchak).",
    none: "— ללא —",
    preview: "תצוגה מקדימה",
    import: "ייבוא רשימה",
    importing: "מייבא…",
    back: "בחירת קובץ אחר",
    needNameId: "יש למפות עמודת שם. מספר תלמיד הוא רשות.",
    imported: "יובאו: {created} נוספו, {updated} עודכנו.",
    skippedNote: "{n} שורות דולגו (חסר מספר תלמיד או שם).",
    dupIds:
      "לא יובא דבר: ב‑{n} שורות חוזר מספר תלמיד שכבר הופיע בשורה קודמת (למשל {examples}). העמודה „{col}” אינה מזהה ייחודי — בחרו את עמודת מספר התלמיד הנכונה וייבאו שוב.",
    dupWarn:
      "בעמודה „{col}” יש רק {distinct} ערכים שונים מתוך {rows} שורות, ולכן היא אינה יכולה לשמש כמספר תלמיד. ייבוא ימזג תלמידים זה לזה.",
    parseError: "לא ניתן לקרוא את הקובץ. השתמשו ב‑CSV או ב‑xlsx עם שורת כותרת.",
    empty: "אין שורות נתונים בקובץ.",
    needName: "יש להזין שם.",
    manualTitle: "הוספת אדם ידנית",
    year: "שנה",
    mId: "מספר תלמיד (רשות)",
    mIdHint: "השאירו ריק וניצור מספר אוטומטית.",
    mShiur: "שיעור",
    mPhone: "טלפון",
    add: "הוספה לרשימה",
    adding: "מוסיף…",
    addedMsg: "{name} נוסף.",
    listTitle: "רשימת תלמידים",
    statusAwaiting: "חסרה תמונה",
    statusMatched: "התקבלה תמונה",
    statusEnrolled: "רשום",
    photo: "תמונה",
    viewPhoto: "פתחו את התמונה המלאה",
    noPhoto: "אין תמונה",
    downloadSelected: "הורדת {n} תמונות",
    listEmpty: "אין עדיין תלמידים ברשימה. העלו רשימה או הוסיפו אדם למעלה.",
    remove: "הסרה",
    search: "חיפוש שם או מספר…",
    noneSelected: "לא נבחרו אנשים.",
    noPhotos: "לאף אחד מהאנשים שנבחרו אין תמונה.",
  },
  review: {
    sortLabel: "הצגה",
    sortNewest: "החדשות קודם",
    sortOldest: "הישנות קודם",
    firstPage: "עמוד ראשון",
    prevPage: "העמוד הקודם",
    nextPage: "העמוד הבא",
    lastPage: "עמוד אחרון",
    title: "תור לאישור",
    subtitle: "תמונות שהתקבלו במייל והותאמו לרשימה. אשרו את האדם הנכון, או דחו תמונה לא תקינה.",
    empty: "אין כרגע פריטים לאישור.",
    from: "מאת",
    candidates: "התאמות מהרשימה",
    approveAs: "אישור בתור",
    reject: "דחייה",
    approving: "מאשר…",
    rejecting: "דוחה…",
    otherId: "התאמה לפי מספר תלמיד אחר",
    otherIdPlaceholder: "מספר תלמיד",
    matchById: "אישור",
    noFaceWarn: "בדיקת הפנים נכשלה — בדקו לפני אישור.",
    unusableWarn: "לא נמצאה תמונה שמישה במייל הזה.",
    noImageBadge: "אין תמונה",
    rosterMissing: "אין ברשימה תלמיד עם מספר זה.",
    approvedMsg: "אושר {name} ← מזהה דלת {userId}.",
    noCandidates: "אין התאמות ברשימה. הזינו מספר תלמיד להתאמה.",
    sourceDoor: "סריקה בדלת",
    sourceEmail: "מייל",
    filterAll: "הכל",
    filterEmail: "מייל",
    filterDenied: "סריקות שנדחו",
    nameLabel: "שם",
    namePlaceholder: "שם מלא",
    addByName: "הוספה",
    needName: "יש להזין שם.",
    orMatchRoster: "או התאמה לרשימה",
    updateExisting: "או עדכון תמונה של אדם קיים",
    pickRoster: "או בחירה מרשימת התלמידים",
    pickRosterSearch: "חיפוש ברשימת התלמידים…",
    pickRosterNone: "לא נמצאה התאמה ברשימה (תלמידים שכבר נרשמו מוסתרים).",
    openFull: "פתחו את התמונה המלאה",
    choosePhoto: "איזו תמונה היא של האדם?",
    usePhoto: "השתמשו בתמונה הזו",
    photoInUse: "בשימוש",
    updateSearch: "חיפוש שם או מספר\u2026",
    updateBtn: "השתמש בתמונה זו",
    updatedMsg: "עודכן #{id}.",
    total: "{n} ממתינות",
    selectAll: "בחר הכל",
    rejectSelected: "דחה {n}",
    submissionAlt: "תמונה שהוגשה",
  },
  addFace: {
    title: "הוספת פנים",
    subtitle: "שם ותמונת פנים – והאדם נוסף לדלת הראשית.",
    nameHint: "באנגלית, כמו שיופיע בדלת",
    photoTips: "פנים ישר למצלמה, אור טוב, בלי כובע ובלי משקפי שמש.",
    add: "הוספה לדלת הראשית",
    adding: "מוסיף…",
    doneTitle: "{name} נוסף לדלת הראשית.",
    doneBody: "הפנים שלו פותחות עכשיו את הדלת הראשית.",
    noFrontDoor: "לא מוגדרת דלת ראשית. פנו למנהל.",
  },
  directory: {
    title: "מדריך",
    subtitle: "האנשים שהמערכת רשמה בדלת (מזהי אוטומציה בלבד). 832 הרשומות הישנות אינן מוצגות.",
    searchPlaceholder: "חיפוש לפי שם או מספר תלמיד…",
    empty: "אין עדיין רשומים.",
    name: "שם",
    studentId: "מספר תלמיד",
    shiur: "שיעור",
    doorId: "מזהה דלת",
    status: "סטטוס",
    repush: "שליחה מחדש",
    remove: "הסרה",
    replacePhoto: "החלפת תמונה",
    download: "הורדה",
    confirmRemove: "להסיר אדם זה מהדלת?",
    confirmRemoveLegacy:
      "⚠ זוהי רשומה קיימת מראש, שלא נוספה על ידי המערכת. מחיקתה מהדלת היא לצמיתות ועלולה לחסום כניסה. בטוחים?",
    confirmRemoveWaiting:
      "האדם הזה מעולם לא נשלח לדלת. להסיר אותו ולבטל את השליחה הממתינה?",
    statusDraft: "טיוטה",
    statusPending: "בתור",
    statusPushed: "בדלת",
    statusFailed: "נכשל",
    statusRemoved: "הוסר",
    viewDevice: "כל מי שבדלת ←",
    deviceTitle: "כל מי שבדלת",
    deviceSubtitle: "ספריית המכשיר המלאה, בזמן אמת — רשומות ישנות + רשומות המערכת.",
    loadingDevice: "טוען את ספריית הדלת…",
    searchDevice: "חיפוש לפי שם או מזהה…",
    face: "פנים",
    yes: "כן",
    no: "לא",
    managedHere: "מנוהל כאן",
    waitingForDoor: "ממתין לדלת",
    waitingCount: "{n} ממתינים לדלת",
    legacy: "ישן",
    totalOnDoor: "{n} אנשים בדלת",
    back: "← חזרה למדריך",
    doorAccess: "דלתות:",
    doorGrant: "מתן גישה לדלת הזו",
    doorRevoke: "הסרת הגישה לדלת הזו",
    sortNewest: "החדשים ביותר",
    sortOldest: "הישנים ביותר",
    sortNameAz: "שם א׳–ת׳",
    sortNameZa: "שם ת׳–א׳",
    refresh: "רענון",
    syncing: "מסנכרן…",
    edit: "עריכה",
    save: "שמירה",
    saving: "שומר…",
    editTitle: "עריכת אדם",
    pin: "קוד",
    group: "קבוצה",
    allGroups: "כל הקבוצות",
    noDoor: "לא הוגדרה דלת. הוסיפו אחת בהגדרות.",
    noDoorShort: "לא הוגדרה דלת.",
    missingUser: "חסר משתמש.",
    justNow: "הרגע",
    minsAgo: "לפני {n} דק׳",
    hrsAgo: "לפני {n} שע׳",
    daysAgo: "לפני {n} ימים",
  },
  settings: {
    title: "הגדרות",
    subtitle: "יעד המכשיר, ברירות מחדל, ויומן הפעילות.",
    deviceTarget: "יעד הדלת",
    scheduleDefault: "לוח זמנים ברירת מחדל",
    pushTransport: "אופן השליחה",
    configured: "מוגדר",
    notConfigured: "לא מוגדר",
    tunnelMode: "מנהרת Cloudflare (שליחה מהענן)",
    auditTitle: "פעילות אחרונה",
    auditEmpty: "אין עדיין פעילות.",
    actor: "מי",
    action: "פעולה",
    target: "יעד",
    when: "מתי",
    system: "מערכת",
  },
  doors: {
    colDoor: "דלת",
    colUrl: "כתובת",
    colEmail: "מייל",
    colSnapshots: "צילומים",
    colStatus: "סטטוס",
    yes: "כן",
    active: "פעיל",
    off: "כבוי",
    disable: "השבתה",
    enable: "הפעלה",
    remove: "הסרה",
    confirmRemove: "להסיר את הדלת \"{name}\"? (לא מוחק אף אחד מהמכשיר.)",
    empty: "אין עדיין דלתות — הוסיפו אחת למטה.",
    addTitle: "הוספת דלת",
    name: "שם",
    namePlaceholder: "דלת אחורית למטבח",
    urlLabel: "כתובת מנהרה",
    urlPlaceholder: "https://kitchen-back.example.org",
    webPassword: "סיסמת אתר",
    receivesEmail: "מקבל תמונות במייל",
    pullDenied: "משיכת סריקות שנדחו",
    testing: "בודק חיבור…",
    addDoor: "הוספת דלת",
    invalid: "הזינו שם, כתובת https תקינה, וסיסמת האתר.",
    loginFailed: "לא ניתן להתחבר לדלת — בדקו את הכתובת והסיסמה.",
    unreachable: "לא הצלחנו להגיע לדלת. בדקו את הכתובת ושהדלת מחוברת.",
    badPassword: "הדלת ענתה אך דחתה את שם המשתמש והסיסמה. סיסמת הניהול מוגדרת על הדלת עצמה ויכולה להיות שונה מדלתות אחרות.",
    locked: "הדלת ננעלה לאחר ניסיונות התחברות כושלים. המתינו כמה דקות ונסו שוב.",
    added: "{name} נוספה.",
  },
  mcp: {
    title: "אסימוני MCP",
    subtitle: "אסימונים שמאפשרים לעוזר (למשל הבוט בווטסאפ) לראות את הדלתות ולהוסיף אליהן אנשים. כל אסימון יכול לעשות רק מה שמסומן כאן.",
    name: "שם",
    namePh: "למשל: בוט ווטסאפ",
    perms: "הרשאות",
    permView: "צפייה בדלתות ובאנשים",
    permEnroll: "הוספת אנשים",
    doors: "דלתות",
    allDoors: "כל הדלתות, כולל דלתות שיתווספו בהמשך",
    create: "יצירת אסימון",
    creating: "יוצר…",
    createTitle: "אסימון חדש",
    tokenOnce: "העתיקו את האסימון עכשיו. הוא לא יוצג שוב.",
    copy: "העתקה",
    copied: "הועתק",
    lastUsed: "שימוש אחרון",
    never: "אף פעם",
    created: "נוצר",
    revoke: "ביטול",
    revoked: "בוטל",
    active: "פעיל",
    none: "אין עדיין אסימונים.",
    noDoors: "יש לבחור לפחות דלת אחת, או את כל הדלתות.",
    endpoint: "כתובת שרת ה-MCP",
  },
  common: {
    comingSoon: "בקרוב.",
    error: "משהו השתבש. נסו שוב.",
    noPermission: "אין לך הרשאה לפעולה הזו (או לא בדלת הזו).",
  },
};

const DICTS: Record<Locale, Dict> = { he, en };

export function getDictionary(locale: Locale): Dict {
  return DICTS[locale] ?? DICTS[DEFAULT_LOCALE];
}

/** Interpolate "{name}"-style placeholders. Keeps the dict fully serializable
 *  so it can cross the server→client boundary in the context provider. */
export function fmt(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, k) =>
    k in vars ? String(vars[k]) : `{${k}}`,
  );
}
