import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type MembershipStatus = {
    #free;
    #premium;
  };

  type ConsultationCategory = {
    #ent;
    #physiotherapy;
  };

  public type UserProfile = {
    name : Text;
    membershipStatus : MembershipStatus;
    consultationsCount : Nat;
  };

  public type Consultation = {
    category : ConsultationCategory;
    symptoms : Text;
    advice : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let consultations = Map.empty<Principal, List.List<Consultation>>();

  /// Retrieves the user profile for the given caller, or traps if not found.
  func getUserProfileForCaller(caller : Principal) : UserProfile {
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };

    // Get existing profile to preserve protected fields
    let existingProfile = userProfiles.get(caller);

    // Users can only update their name, not membership status or consultation count
    // These fields are managed by the system
    let updatedProfile = switch (existingProfile) {
      case (null) {
        // New profile - initialize with free membership and zero consultations
        {
          name = profile.name;
          membershipStatus = #free;
          consultationsCount = 0;
        };
      };
      case (?existing) {
        // Existing profile - preserve membership status and consultation count
        {
          name = profile.name;
          membershipStatus = existing.membershipStatus;
          consultationsCount = existing.consultationsCount;
        };
      };
    };

    userProfiles.add(caller, updatedProfile);
  };

  public query ({ caller }) func getConsultationHistory() : async [Consultation] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view consultation history");
    };
    switch (consultations.get(caller)) {
      case (null) { [] };
      case (?history) { history.toArray() };
    };
  };

  public query ({ caller }) func getAllConsultationsForUser(user : Principal) : async [Consultation] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all consultations");
    };
    switch (consultations.get(user)) {
      case (null) { [] };
      case (?history) { history.toArray() };
    };
  };

  func getAdvice(category : ConsultationCategory, symptoms : Text) : Text {
    let symptomsLower = symptoms.toLower();
    switch (category) {
      case (#ent) {
        if (symptomsLower.contains(#text "ear pain")) { return "Try a warm compress and avoid loud noises. Consult a doctor if severe." };
        if (symptomsLower.contains(#text "hearing loss")) { return "Check for wax buildup. Seek medical advice if immediate or severe." };
        if (symptomsLower.contains(#text "tinnitus")) { return "Reduce caffeine intake. Consult a specialist if persistent." };
        if (symptomsLower.contains(#text "nasal congestion")) { return "Use saline nasal sprays, stay hydrated." };
        if (symptomsLower.contains(#text "sore throat")) { return "Gargle salt water, drink warm fluids." };
        "General ENT advice: maintain good hygiene, stay hydrated, and avoid irritants.";
      };
      case (#physiotherapy) {
        if (symptomsLower.contains(#text "back pain")) { return "Maintain good posture, try gentle stretching exercises." };
        if (symptomsLower.contains(#text "knee pain")) { return "Ice packs can reduce inflammation, use support when needed." };
        if (symptomsLower.contains(#text "shoulder pain")) { return "Gentle shoulder movements may help; avoid heavy lifting." };
        if (symptomsLower.contains(#text "joint stiffness")) { return "Frequent gentle movement and heat therapy can assist." };
        if (symptomsLower.contains(#text "muscle strain")) { return "Rest, compression, and ice packs are beneficial." };
        "General Physio advice: stay active, use proper techniques when exercising, and consult a specialist when in doubt.";
      };
    };
  };

  public shared ({ caller }) func submitConsultation(category : ConsultationCategory, symptoms : Text) : async Consultation {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit consultations");
    };

    let profile = getUserProfileForCaller(caller);

    if (profile.membershipStatus == #free and profile.consultationsCount >= 2) {
      Runtime.trap("Free membership allows only 2 consultations. Please upgrade to premium.");
    };

    let advice = getAdvice(category, symptoms);

    let consultation : Consultation = {
      category;
      symptoms;
      advice;
    };

    let updatedConsultations = switch (consultations.get(caller)) {
      case (null) { List.singleton<Consultation>(consultation) };
      case (?history) {
        let newHistory = List.fromIter<Consultation>(history.values());
        newHistory.add(consultation);
        newHistory;
      };
    };

    consultations.add(caller, updatedConsultations);

    userProfiles.add(
      caller,
      {
        profile with
        consultationsCount = profile.consultationsCount + 1;
      },
    );

    consultation;
  };

  public shared ({ caller }) func upgradeMembership(user : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upgrade membership");
    };
    switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) {
        userProfiles.add(
          user,
          {
            profile with
            membershipStatus = #premium;
          },
        );
      };
    };
  };
};
