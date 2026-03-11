import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import Text "mo:core/Text";

actor {
  type PersonalInfo = {
    name : Text;
    email : Text;
    phone : Text;
    location : Text;
    website : Text;
  };

  public type WorkExperience = {
    company : Text;
    title : Text;
    startDate : Text;
    endDate : Text;
    description : Text;
  };

  public type Education = {
    school : Text;
    degree : Text;
    startDate : Text;
    endDate : Text;
    description : Text;
  };

  public type Resume = {
    id : Text;
    title : Text;
    template : Text;
    personalInfo : PersonalInfo;
    summary : Text;
    workExperience : [WorkExperience];
    education : [Education];
    skills : [Text];
  };

  public type Plan = {
    planName : Text;
    resumeLimit : Nat;
  };

  public type DownloadRecord = {
    userId : Text;
    resumeId : Text;
    timestamp : Time.Time;
  };

  public type UserProfile = {
    name : Text;
  };

  public type UsageStats = {
    userId : Principal;
    plan : Plan;
    usageCount : Nat;
    resumeCount : Nat;
  };

  module Resume {
    public func compare(resume1 : Resume, resume2 : Resume) : Order.Order {
      Text.compare(resume1.id, resume2.id);
    };
  };

  let resumes = Map.empty<Text, Resume>();
  let resumeOwners = Map.empty<Text, Principal>();
  let plans = Map.empty<Principal, Plan>();
  let usageCounts = Map.empty<Principal, Nat>();
  let downloadHistoryList = List.empty<DownloadRecord>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Stripe Configuration
  var stripeConfig : ?Stripe.StripeConfiguration = null;

  // Authorization mixin
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  func getOrDefault<T>(map : Map.Map<Principal, T>, key : Principal, defaultValue : T) : T {
    switch (map.get(key)) {
      case (null) { defaultValue };
      case (?value) { value };
    };
  };

  func isResumeOwner(resumeId : Text, caller : Principal) : Bool {
    switch (resumeOwners.get(resumeId)) {
      case (null) { false };
      case (?owner) { Principal.equal(owner, caller) };
    };
  };

  func countUserResumes(userId : Principal) : Nat {
    var count = 0;
    for ((resumeId, owner) in resumeOwners.entries()) {
      if (Principal.equal(owner, userId)) {
        count += 1;
      };
    };
    count;
  };

  // Stripe Integration

  public query ({ caller }) func isStripeConfigured() : async Bool {
    stripeConfig != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    stripeConfig := ?config;
  };

  func getStripeConfig() : Stripe.StripeConfiguration {
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfig(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfig(), caller, items, successUrl, cancelUrl, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not Principal.equal(caller, user) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Resume Management
  public shared ({ caller }) func createResume(resume : Resume) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create resumes");
    };

    let currentPlan = getOrDefault(plans, caller, { planName = "free"; resumeLimit = 2 });
    let currentUsage = getOrDefault(usageCounts, caller, 0);

    if (currentUsage >= currentPlan.resumeLimit) {
      Runtime.trap("Resume limit reached for current plan");
    };

    // Check if resume ID already exists
    switch (resumes.get(resume.id)) {
      case (?_) { Runtime.trap("Resume ID already exists") };
      case (null) {};
    };

    resumes.add(resume.id, resume);
    resumeOwners.add(resume.id, caller);
    usageCounts.add(caller, currentUsage + 1);
  };

  public query ({ caller }) func getResume(id : Text) : async Resume {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get resumes");
    };

    switch (resumes.get(id)) {
      case (null) { Runtime.trap("Resume does not exist") };
      case (?resume) {
        // Check ownership unless admin
        if (not isResumeOwner(id, caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: You can only view your own resumes");
        };
        resume;
      };
    };
  };

  public shared ({ caller }) func updateResume(resume : Resume) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update resumes");
    };

    // Check if resume exists
    switch (resumes.get(resume.id)) {
      case (null) { Runtime.trap("Resume does not exist") };
      case (?_) {
        // Check ownership
        if (not isResumeOwner(resume.id, caller)) {
          Runtime.trap("Unauthorized: You can only update your own resumes");
        };
        resumes.add(resume.id, resume);
      };
    };
  };

  public shared ({ caller }) func deleteResume(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete resumes");
    };

    // Check if resume exists
    switch (resumes.get(id)) {
      case (null) { Runtime.trap("Resume does not exist") };
      case (?_) {
        // Check ownership
        if (not isResumeOwner(id, caller)) {
          Runtime.trap("Unauthorized: You can only delete your own resumes");
        };
        resumes.remove(id);
        resumeOwners.remove(id);
      };
    };
  };

  public query ({ caller }) func getAllResumes() : async [Resume] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get resumes");
    };

    // Return only caller's resumes
    let userResumes = List.empty<Resume>();
    for ((resumeId, resume) in resumes.entries()) {
      if (isResumeOwner(resumeId, caller)) {
        userResumes.add(resume);
      };
    };
    userResumes.toArray().sort();
  };

  // Plan Management
  public query ({ caller }) func canCreateResume() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check resume creation");
    };

    let currentPlan = getOrDefault(plans, caller, { planName = "free"; resumeLimit = 2 });
    let currentUsage = getOrDefault(usageCounts, caller, 0);
    currentUsage < currentPlan.resumeLimit;
  };

  public query ({ caller }) func getCurrentPlan() : async Plan {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their plan");
    };

    getOrDefault(
      plans,
      caller,
      {
        planName = "free";
        resumeLimit = 2;
      },
    );
  };

  public shared ({ caller }) func upgradeToPro() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upgrade plans");
    };

    plans.add(
      caller,
      {
        planName = "pro";
        resumeLimit = 999999;
      },
    );
  };

  // Download History
  public shared ({ caller }) func trackDownload(resumeId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can track downloads");
    };

    // Verify resume exists
    switch (resumes.get(resumeId)) {
      case (null) { Runtime.trap("Resume does not exist") };
      case (?_) {
        // Verify ownership
        if (not isResumeOwner(resumeId, caller)) {
          Runtime.trap("Unauthorized: You can only download your own resumes");
        };

        let record : DownloadRecord = {
          userId = caller.toText();
          resumeId;
          timestamp = Time.now();
        };

        downloadHistoryList.add(record);
      };
    };
  };

  public query ({ caller }) func getDownloadHistory() : async [DownloadRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get download history");
    };

    // Return only caller's download history
    let userHistory = List.empty<DownloadRecord>();
    let callerText = caller.toText();
    for (record in downloadHistoryList.values()) {
      if (record.userId == callerText) {
        userHistory.add(record);
      };
    };
    userHistory.toArray();
  };

  // Admin Functions
  public query ({ caller }) func adminGetAllUsers() : async [Principal] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all users");
    };

    let allUsers = List.empty<Principal>();
    for (user in userProfiles.keys()) {
      allUsers.add(user);
    };
    allUsers.toArray();
  };

  public query ({ caller }) func adminGetAllResumes() : async [Resume] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all resumes");
    };

    resumes.values().toArray().sort();
  };

  public query ({ caller }) func adminGetUsageStats() : async [UsageStats] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view usage stats");
    };

    let stats = List.empty<UsageStats>();
    for (user in userProfiles.keys()) {
      let plan = getOrDefault(plans, user, { planName = "free"; resumeLimit = 2 });
      let usageCount = getOrDefault(usageCounts, user, 0);
      let resumeCount = countUserResumes(user);

      stats.add({
        userId = user;
        plan;
        usageCount;
        resumeCount;
      });
    };
    stats.toArray();
  };

  public query ({ caller }) func adminGetAllDownloadHistory() : async [DownloadRecord] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all download history");
    };

    downloadHistoryList.toArray();
  };
};
