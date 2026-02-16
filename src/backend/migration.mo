import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

module {
  type Coordinates = {
    latitude : Float;
    longitude : Float;
    accuracy : ?Float;
    time : Time.Time;
  };

  type TravelMode = {
    #walking;
    #cycling;
    #driving;
    #transit;
    #other : Text;
  };

  type VerificationStatus = {
    verifiedBy : Text;
    verificationTimestamp : Int;
    uniqueHash : Text;
    ageConfirmed : Bool;
    gender : ?Text;
  };

  type PublicProfile = {
    username : Text;
    displayName : Text;
    interests : [Text];
    country : Text;
    city : ?Text;
    isTraveler : Bool;
  };

  type LocalGuide = {
    guideId : Text;
    username : Text;
    location : Text;
    verified : Bool;
    rating : ?Float;
    languages : [Text];
    skills : [Text];
    description : Text;
  };

  type LocalGuideProfile = {
    localGuide : LocalGuide;
    verificationStatus : VerificationStatus;
  };

  type PersistentUserProfile = {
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

  type LocationSharingStatus = {
    #active : {
      startTime : Time.Time;
      vehiclePlateNumber : ?Text;
      currentCoordinates : ?Coordinates;
      lastUpdate : Time.Time;
    };
    #ended;
  };

  type SosStatus = { #pending; #acknowledged; #resolved };

  type SosEvent = {
    userId : Text;
    coordinates : Coordinates;
    status : SosStatus;
    timestamp : Time.Time;
  };

  type CommunityGroup = {
    groupId : Text;
    name : Text;
    description : Text;
    members : [Text];
    admins : [Text];
    verified : Bool;
  };

  type ChatMessage = {
    senderNickname : Text;
    groupId : Text;
    timestamp : Time.Time;
    content : Text;
  };

  type OldActor = {
    persistentUserProfiles : Map.Map<Principal, PersistentUserProfile>;
    sosEvents : Map.Map<Principal, SosEvent>;
    locationSharingStatus : Map.Map<Principal, LocationSharingStatus>;
    localGuides : Map.Map<Principal, LocalGuideProfile>;
    communityGroups : Map.Map<Principal, CommunityGroup>;
    groupMessages : Map.Map<Principal, List.List<ChatMessage>>;
  };

  type NewActor = {
    persistentUserProfiles : Map.Map<Principal, PersistentUserProfile>;
    sosEvents : Map.Map<Principal, SosEvent>;
    locationSharingStatus : Map.Map<Principal, LocationSharingStatus>;
    localGuides : Map.Map<Principal, LocalGuideProfile>;
    communityGroups : Map.Map<Principal, CommunityGroup>;
    groupMessages : Map.Map<Text, List.List<ChatMessage>>;
  };

  public func run(old : OldActor) : NewActor {
    let migratedGroupMessages = Map.empty<Text, List.List<ChatMessage>>();
    for ((principal, messages) in old.groupMessages.entries()) {
      let principalText = principal.toText();
      migratedGroupMessages.add(principalText, messages);
    };
    { old with groupMessages = migratedGroupMessages };
  };
};
