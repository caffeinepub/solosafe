import Time "mo:core/Time";
import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Migration "migration";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// EXCLUDES NON-MIGRATION-COMPATIBLE ARWEAVE STORAGE SUPPORT
// Actually store verification claims in verificationStatus.userid as Uniqu3r existence proof of verification
(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type Coordinates = {
    latitude : Float;
    longitude : Float;
    accuracy : ?Float;
    time : Time.Time;
  };

  public type TravelMode = {
    #walking;
    #cycling;
    #driving;
    #transit;
    #other : Text;
  };

  public type VerificationStatus = {
    verifiedBy : Text; // e.g. Google, Allpay
    verificationTimestamp : Int;
    uniqueHash : Text;
    ageConfirmed : Bool;
    gender : ?Text; // Made optional
  };

  public type PublicProfile = {
    username : Text;
    displayName : Text;
    interests : [Text];
    country : Text;
    city : ?Text;
    isTraveler : Bool;
  };

  public type LocalGuide = {
    guideId : Text; // Human readable guideID
    username : Text;
    location : Text;
    verified : Bool;
    rating : ?Float;
    languages : [Text];
    skills : [Text];
    description : Text;
  };

  public type LocalGuideProfile = {
    localGuide : LocalGuide;
    verificationStatus : VerificationStatus; // This is not public
  };

  public type PersistentUserProfile = {
    userId : Text;
    phoneNumber : Text;
    emergencyContacts : [Text];
    fullName : Text;
    profilePicture : Text;
    avatar : Text;
    department : Text;
    modeOfTravel : TravelMode;
    vehiclePlateNumber : Text;
    publicProfile : PublicProfile;
    verificationStatus : VerificationStatus;
  };

  public type LocationSharingStatus = {
    #active : {
      startTime : Time.Time;
      vehiclePlateNumber : ?Text;
      currentCoordinates : ?Coordinates;
      lastUpdate : Time.Time;
    };
    #ended;
  };

  public type SosStatus = { #pending; #acknowledged; #resolved };

  public type SosEvent = {
    userId : Text;
    coordinates : Coordinates;
    status : SosStatus;
    timestamp : Time.Time;
  };

  public type CommunityGroup = {
    groupId : Text;
    name : Text;
    description : Text;
    members : [Text];
    admins : [Text];
    verified : Bool;
  };

  public type ChatMessage = {
    senderNickname : Text;
    groupId : Text;
    timestamp : Time.Time;
    content : Text;
  };

  public type LocalStay = {
    stayId : Text;
    hostName : Text;
    location : Text;
    contactInfo : Text;
    description : Text;
    pricePerNight : Nat;
    isVerified : Bool;
  };

  public type IdVerificationRecord = {
    submissionTimestamp : Int;
    verificationStatus : Bool;
    hashReference : Text;
  };

  public type OnboardingStatus = { #pending; #submittedId; #verified; #complete };

  public type OnboardingRecord = {
    principal : Principal;
    status : OnboardingStatus;
    idVerification : ?IdVerificationRecord;
    publicProfile : ?PublicProfile;
  };

  let persistentUserProfiles = Map.empty<Principal, PersistentUserProfile>();
  let sosEvents = Map.empty<Principal, SosEvent>();
  let locationSharingStatus = Map.empty<Principal, LocationSharingStatus>();
  let localGuides = Map.empty<Principal, LocalGuideProfile>();
  let communityGroups = Map.empty<Principal, CommunityGroup>();
  let groupMessages = Map.empty<Text, List.List<ChatMessage>>();
  let localStays = Map.empty<Text, LocalStay>();
  let onboardingRecords = Map.empty<Principal, OnboardingRecord>();

  // Demo data for Local Guides (stored in stable Map)
  func createDemoLocalGuide() : LocalGuideProfile {
    let verificationDemo : VerificationStatus = {
      verifiedBy = "Gov Agency";
      verificationTimestamp = 12345678;
      uniqueHash = "guide-4098";
      ageConfirmed = true;
      gender = ?("male");
    };

    let localGuide : LocalGuide = {
      guideId = "guide-4098";
      username = "rajpath";
      location = "New Delhi";
      verified = true;
      rating = ?4.8;
      languages = ["Hindi", "English"];
      skills = ["history", "shopping assistance", "transportation"];
      description = "Experienced local guide with government certification.";
    };

    {
      localGuide;
      verificationStatus = verificationDemo;
    };
  };

  func createDemoCommunityGroup() : CommunityGroup {
    {
      groupId = "group-10983";
      name = "Delhi Guides";
      description = "Verified local guides in Delhi";
      members = ["rajpath", "delhi_helper", "traveler123"];
      admins = ["rajpath"];
      verified = true;
    };
  };

  func createDemoUserProfile() : PersistentUserProfile {
    let verificationDemo : VerificationStatus = {
      verifiedBy = "Google";
      verificationTimestamp = 12345678;
      uniqueHash = "0x0123456789abcdef";
      ageConfirmed = true;
      gender = ?("female");
    };

    let publicProfile : PublicProfile = {
      username = "anudeep";
      displayName = "anudeep";
      interests = ["travel", "food"];
      country = "US";
      city = ?("San Jose");
      isTraveler = true;
    };

    {
      userId = "0x0123456789abcdef";
      phoneNumber = "1234567890";
      emergencyContacts = ["1234567890"];
      fullName = "anudeep";
      profilePicture = "https://avatars.discourse-cdn.com/v1ghZGl4CiOC7szP52kxVxb03g";
      avatar = "https://www.flaticon.com/svg/static/icons/svg/3135/3135715.svg";
      department = "Business";
      modeOfTravel = #walking;
      vehiclePlateNumber = "";
      publicProfile;
      verificationStatus = verificationDemo;
    };
  };

  func createDemoLocalStay() : LocalStay {
    {
      stayId = "stay-001";
      hostName = "safehost";
      location = "Bangalore";
      contactInfo = "safehost@example.com";
      description = "Safe and comfortable stay in Bangalore.";
      pricePerNight = 50;
      isVerified = true;
    };
  };

  // Helper function to check if caller is a member of a group
  func isGroupMember(groupId : Text, callerPrincipal : Text) : Bool {
    let foundGroups = communityGroups.values().filter(
      func(group) { group.groupId == groupId }
    );

    switch (foundGroups.size()) {
      case (1) {
        let group = foundGroups.toArray()[0];
        group.members.find(func(member) { member == callerPrincipal }) != null;
      };
      case (_) { false };
    };
  };

  // Automatically add demo local guide and group on startup - admin only
  public shared ({ caller }) func initializeDemographicData() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can initialize demo data");
    };

    let demoLocalGuide = createDemoLocalGuide();
    let demoLocalGuidePrincipal = Principal.fromText("vfdhy-qaaaa-aaaah-abemgabq");
    localGuides.add(demoLocalGuidePrincipal, demoLocalGuide);

    let demoGroup = createDemoCommunityGroup();
    let demoGroupPrincipal = Principal.fromText("vfdhy-qaaaa-aaaah-abemgaga");
    communityGroups.add(demoGroupPrincipal, demoGroup);

    let demoUser = createDemoUserProfile();
    let demoUserPrincipal = Principal.fromText("vfdhy-qaaaa-aaaah-abemgaaa");
    persistentUserProfiles.add(demoUserPrincipal, demoUser);

    let demoStay = createDemoLocalStay();
    localStays.add(demoStay.stayId, demoStay);
  };

  // Get caller's own profile (required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?PersistentUserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    persistentUserProfiles.get(caller);
  };

  // Get another user's profile (only self or admin)
  public query ({ caller }) func getUserProfile(user : Principal) : async ?PersistentUserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    persistentUserProfiles.get(user);
  };

  // Persist any profile changes from the dapp
  public shared ({ caller }) func saveCallerUserProfile(profile : PersistentUserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    persistentUserProfiles.add(caller, profile);
  };

  // Update location coordinates for authenticated users
  public shared ({ caller }) func updateLocation(latitude : Float, longitude : Float, accuracy : ?Float) : async Coordinates {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update location");
    };

    let coordinates : Coordinates = {
      latitude;
      longitude;
      accuracy;
      time = Time.now();
    };

    switch (locationSharingStatus.get(caller)) {
      case (?#active { startTime; vehiclePlateNumber; currentCoordinates; lastUpdate }) {
        locationSharingStatus.add(
          caller,
          #active {
            startTime;
            vehiclePlateNumber;
            currentCoordinates = ?coordinates;
            lastUpdate = Time.now();
          },
        );
      };
      case (_) {
        Runtime.trap("Location sharing not active");
      };
    };
    coordinates;
  };

  // Start location sharing for authenticated users
  public shared ({ caller }) func startLocationSharing() : async LocationSharingStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can start location sharing");
    };

    switch (persistentUserProfiles.get(caller)) {
      case (?persistentProfile) {
        let status = #active {
          startTime = Time.now();
          vehiclePlateNumber = ?persistentProfile.vehiclePlateNumber;
          currentCoordinates = null;
          lastUpdate = Time.now();
        };
        locationSharingStatus.add(caller, status);
        status;
      };
      case (null) { Runtime.trap("User profile not found") };
    };
  };

  // Stop location sharing for authenticated users
  public shared ({ caller }) func stopLocationSharing() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can stop location sharing");
    };

    switch (locationSharingStatus.get(caller)) {
      case (?_) {
        locationSharingStatus.add(caller, #ended : LocationSharingStatus);
        ();
      };
      case (null) { Runtime.trap("Location sharing not started yet") };
    };
  };

  // Get the current location for authenticated users
  public query ({ caller }) func getCurrentLocation() : async LocationSharingStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get current location");
    };
    switch (locationSharingStatus.get(caller)) {
      case (?#active { currentCoordinates }) {
        switch (currentCoordinates) {
          case (?coords) {
            #active {
              startTime = Time.now();
              vehiclePlateNumber = null;
              currentCoordinates = ?coords;
              lastUpdate = Time.now();
            };
          };
          case (null) { #ended };
        };
      };
      case (_) { #ended };
    };
  };

  // Get public profile for a given userId - accessible by anyone including guests
  public query ({ caller }) func getPublicProfile(userId : Text) : async PublicProfile {
    let matchingUser = persistentUserProfiles.values().find(
      func(profile) {
        profile.userId == userId;
      }
    );

    switch (matchingUser) {
      case (?userProfile) { userProfile.publicProfile };
      case (null) { Runtime.trap("User resources not found") };
    };
  };

  // Get all public profiles - accessible by anyone including guests
  public query ({ caller }) func getAllProfiles() : async [PublicProfile] {
    persistentUserProfiles.values().map<PersistentUserProfile, PublicProfile>(
      func(profile) { profile.publicProfile }
    ).toArray();
  };

  // Local Guides Functionality - accessible by anyone including guests
  public query ({ caller }) func getLocalGuides() : async [LocalGuide] {
    localGuides.values().map<LocalGuideProfile, LocalGuide>(
      func(guideProfile) { guideProfile.localGuide }
    ).toArray();
  };

  public query ({ caller }) func getVerifiedGuides() : async [LocalGuide] {
    let verifiedGuides = localGuides.values().filter(
      func(guideProfile) { guideProfile.localGuide.verified }
    );

    verifiedGuides.map<LocalGuideProfile, LocalGuide>(
      func(guideProfile) { guideProfile.localGuide }
    ).toArray();
  };

  public shared ({ caller }) func addLocalGuide(guide : LocalGuide) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add local guides");
    };

    let guideProfile : LocalGuideProfile = {
      localGuide = guide;
      verificationStatus = {
        verifiedBy = "none";
        verificationTimestamp = Time.now();
        uniqueHash = guide.guideId;
        ageConfirmed = false;
        gender = null;
      };
    };

    localGuides.add(caller, guideProfile);
  };

  public shared ({ caller }) func verifyGuide(guideId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can verify guides");
    };

    let foundGuides = localGuides.values().filter(
      func(profile) { profile.localGuide.guideId == guideId }
    );

    switch (foundGuides.size()) {
      case (1) {
        let updatedGuides = foundGuides.map(
          func(profile) {
            {
              profile with
              localGuide = {
                profile.localGuide with verified = true;
              };
            };
          }
        );

        switch (updatedGuides.toArray().size()) {
          case (1) {
            let updatedGuide = updatedGuides.toArray()[0];
            let guideEntry = localGuides.entries().find(
              func((_, profile)) { profile.localGuide.guideId == guideId }
            );
            switch (guideEntry) {
              case (?entry) {
                let (principal, _) = entry;
                localGuides.add(principal, updatedGuide);
              };
              case (null) {};
            };
          };
          case (_) {};
        };
        ();
      };
      case (0) { Runtime.trap("Guide not found") };
      case (_) { Runtime.trap("Multiple guides found with same ID") };
    };
  };

  // Community/Groups Functionality - accessible by anyone including guests
  public query ({ caller }) func getGroups() : async [CommunityGroup] {
    communityGroups.values().toArray();
  };

  public shared ({ caller }) func joinGroup(groupId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can join groups");
    };

    let foundGroups = communityGroups.values().filter(
      func(group) { group.groupId == groupId }
    );

    if (foundGroups.size() == 0) {
      Runtime.trap("Group not found");
    };

    if (foundGroups.size() > 1) {
      Runtime.trap("Multiple groups found with same ID");
    };

    let group = foundGroups.toArray()[0];
    let callerText = caller.toText();

    // Check if already a member
    if (group.members.find(func(member) { member == callerText }) != null) {
      Runtime.trap("Already a member of this group");
    };

    let updatedMembers = group.members.concat([callerText]);
    let updatedGroup = { group with members = updatedMembers };

    let groupEntry = communityGroups.entries().find(
      func((_, g)) { g.groupId == groupId }
    );

    switch (groupEntry) {
      case (?entry) {
        let (principal, _) = entry;
        communityGroups.add(principal, updatedGroup);
      };
      case (null) {
        Runtime.trap("Group not found in storage");
      };
    };
  };

  public shared ({ caller }) func addMessage(groupId : Text, content : Text, senderNickname : Text) : async ChatMessage {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };

    // Verify caller is a member of the group
    if (not isGroupMember(groupId, caller.toText())) {
      Runtime.trap("Unauthorized: Must be a group member to post messages");
    };

    let message : ChatMessage = {
      groupId;
      content;
      senderNickname;
      timestamp = Time.now();
    };

    let currentTime = Time.now();
    switch (groupMessages.get(groupId)) {
      case (?messages) {
        messages.add(message);
        message;
      };
      case (null) {
        let newList = List.fromArray<ChatMessage>([message]);
        groupMessages.add(groupId, newList);
        message;
      };
    };
  };

  public query ({ caller }) func getMessages(groupId : Text, limit : Nat) : async [ChatMessage] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can read messages");
    };

    // Verify caller is a member of the group
    if (not isGroupMember(groupId, caller.toText())) {
      Runtime.trap("Unauthorized: Must be a group member to read messages");
    };

    var messagesRemaining = 0;
    let filteredMessages = groupMessages.values().find(
      func(messages) { messages.size() > 0 }
    );

    switch (filteredMessages) {
      case (?messages) {
        Array.tabulate<ChatMessage>(
          limit,
          func(i) {
            var message : ?ChatMessage = null;
            var currCount = 0;
            while (currCount <= i) {
              messagesRemaining += 1;
              if (messagesRemaining == i + 1) { message := ?messages.toArray()[0] };
              currCount += 1;
            };
            switch (message) {
              case (?m) { m };
              case (null) { Runtime.trap("Message not found") };
            };
          },
        );
      };
      case (null) { [] };
    };
  };

  // Search Groups by interest - accessible by anyone including guests
  public query ({ caller }) func searchGroupsByInterest(interest : Text) : async [CommunityGroup] {
    communityGroups.values().filter(
      func(group) { group.description.contains(#text interest) }
    ).toArray();
  };

  // Search Groups by location - accessible by anyone including guests
  public query ({ caller }) func searchGroupsByLocation(location : Text) : async [CommunityGroup] {
    communityGroups.values().filter(
      func(group) { group.name.contains(#text location) }
    ).toArray();
  };

  // Search public profiles by country - accessible by anyone including guests
  public query ({ caller }) func searchByCountry(country : Text) : async [PublicProfile] {
    persistentUserProfiles.values().filter(
      func(profile) { profile.publicProfile.country == country }
    ).map<PersistentUserProfile, PublicProfile>(
      func(profile) { profile.publicProfile }
    ).toArray();
  };

  // Search public profiles by interest - accessible by anyone including guests
  public query ({ caller }) func searchByInterest(interest : Text) : async [PublicProfile] {
    persistentUserProfiles.values().filter(
      func(profile) { profile.publicProfile.interests.find(func(i) { i == interest }) != null }
    ).map<PersistentUserProfile, PublicProfile>(
      func(profile) { profile.publicProfile }
    ).toArray();
  };

  // Get verification status for a given userId - PRIVATE: only self or admin
  public query ({ caller }) func getVerificationStatus(userId : Text) : async VerificationStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access verification status");
    };

    let matchingUser = persistentUserProfiles.values().find(
      func(profile) {
        profile.userId == userId;
      }
    );

    switch (matchingUser) {
      case (?userProfile) {
        // Check if caller is requesting their own verification status or is an admin
        let callerProfile = persistentUserProfiles.get(caller);
        switch (callerProfile) {
          case (?profile) {
            if (profile.userId == userId or AccessControl.isAdmin(accessControlState, caller)) {
              userProfile.verificationStatus;
            } else {
              Runtime.trap("Unauthorized: Can only view your own verification status");
            };
          };
          case (null) {
            // If caller has no profile but is admin, allow access
            if (AccessControl.isAdmin(accessControlState, caller)) {
              userProfile.verificationStatus;
            } else {
              Runtime.trap("Unauthorized: Can only view your own verification status");
            };
          };
        };
      };
      case (null) { Runtime.trap("User resources not found") };
    };
  };

  // Trigger SOS for authenticated users
  public shared ({ caller }) func triggerSos(latitude : Float, longitude : Float) : async SosEvent {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can trigger SOS");
    };

    let currentTime = Time.now();
    let coordinates : Coordinates = {
      latitude;
      longitude;
      accuracy = null;
      time = currentTime;
    };

    let sosEvent : SosEvent = {
      userId = caller.toText();
      coordinates;
      status = #pending;
      timestamp = currentTime;
    };

    sosEvents.add(caller, sosEvent);
    sosEvent;
  };

  // Get SOS status for authenticated users
  public query ({ caller }) func getSosStatus() : async ?SosEvent {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get SOS status");
    };
    sosEvents.get(caller);
  };

  public query ({ caller }) func getLocalStays() : async [LocalStay] {
    localStays.values().toArray();
  };
};
