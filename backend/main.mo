import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Blob "mo:core/Blob";
import Nat8 "mo:core/Nat8";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type UserProfile = {
    name : Text;
  };

  public type Preferences = {
    styleKeywords : Text;
    topSize : ?Text;
    bottomSize : ?Text;
    shoeSize : ?Text;
    occasions : [Text];
    budgetRange : ?Text;
    preferredColors : [Text];
    dislikedColors : [Text];
    climateSeason : ?Text;
    constraints : Text;
  };

  public type VisualInput = {
    id : Text;
    blob : Storage.ExternalBlob;
    name : Text;
    contentType : Text;
    size : Nat;
    createdAt : Time.Time;
    notes : Text;
  };

  public type Recommendation = {
    id : Text;
    occasion : Text;
    outfits : [Outfit];
    stylingGuidance : Text;
    trendInsights : Text;
    createdAt : Time.Time;
  };

  public type Outfit = {
    items : [Text];
    accessories : [Text];
    colorScheme : [Text];
    description : Text;
  };

  module Outfit {
    public func compare(a : Outfit, b : Outfit) : Order.Order {
      Text.compare(a.description, b.description);
    };
  };

  public type RecommendationInput = {
    occasion : Text;
    visualInputIds : [Text];
  };

  public type RecommendationResponse = {
    recommendation : Recommendation;
    savedHistoryEmpty : Bool;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let savedPreferences = Map.empty<Principal, Preferences>();
  let visualInputs = Map.empty<Principal, List.List<VisualInput>>();
  let recommendationHistory = Map.empty<Principal, List.List<Recommendation>>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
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
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func savePreferences(pref : Preferences) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save preferences");
    };
    savedPreferences.add(caller, pref);
  };

  public query ({ caller }) func getPreferences() : async ?Preferences {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view preferences");
    };
    savedPreferences.get(caller);
  };

  public shared ({ caller }) func uploadVisualInput(blob : Storage.ExternalBlob, name : Text, contentType : Text, size : Nat, notes : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upload images");
    };

    let newId = name # Time.now().toText();

    let newInput : VisualInput = {
      id = newId;
      blob;
      name;
      contentType;
      size;
      createdAt = Time.now();
      notes;
    };

    let currentInputs = switch (visualInputs.get(caller)) {
      case (null) { List.empty<VisualInput>() };
      case (?inputs) { inputs };
    };

    currentInputs.add(newInput);
    visualInputs.add(caller, currentInputs);
    newId;
  };

  public query ({ caller }) func listVisualInputs() : async [VisualInput] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can list images");
    };
    switch (visualInputs.get(caller)) {
      case (null) { [] };
      case (?inputs) { inputs.toArray() };
    };
  };

  public shared ({ caller }) func deleteVisualInput(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete images");
    };

    switch (visualInputs.get(caller)) {
      case (null) { Runtime.trap("No images found") };
      case (?inputs) {
        let filteredInputs = inputs.toArray().filter(
          func(inp) { inp.id != id }
        );
        visualInputs.add(caller, List.fromArray<VisualInput>(filteredInputs));
      };
    };
  };

  public shared ({ caller }) func generateRecommendation(input : RecommendationInput) : async RecommendationResponse {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can generate recommendations");
    };

    let preferences = switch (savedPreferences.get(caller)) {
      case (null) { Runtime.trap("No preferences found") };
      case (?prefs) { prefs };
    };

    let _selectedVisualInputs = switch (visualInputs.get(caller)) {
      case (null) { List.empty<VisualInput>() };
      case (?inputs) { inputs };
    };

    let outfits = [createOutfit("Classic Work Look", ["Blazer", "Button-up Shirt", "Trousers"], ["Leather Belt", "Watch"], ["Blue", "White"])];

    let recommendation : Recommendation = {
      id = input.occasion # Time.now().toText();
      occasion = input.occasion;
      outfits;
      stylingGuidance = "Pair a blazer with trousers for a classic work look. ";
      trendInsights = "Blazers are trending for both men and women this season.";
      createdAt = Time.now();
    };

    let currentRecommendations = switch (recommendationHistory.get(caller)) {
      case (null) { List.empty<Recommendation>() };
      case (?recs) { recs };
    };

    currentRecommendations.add(recommendation);
    recommendationHistory.add(caller, currentRecommendations);

    let savedHistoryEmpty = currentRecommendations.size() <= 1;
    { recommendation; savedHistoryEmpty };
  };

  func createOutfit(description : Text, items : [Text], accessories : [Text], colorScheme : [Text]) : Outfit {
    {
      items;
      accessories;
      colorScheme;
      description;
    };
  };

  public query ({ caller }) func getRecommendationHistory() : async [Recommendation] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view history");
    };
    switch (recommendationHistory.get(caller)) {
      case (null) { [] };
      case (?recs) { recs.toArray() };
    };
  };

  func compareRecommendationsByOccasion(a : Recommendation, b : Recommendation) : Order.Order {
    Text.compare(a.occasion, b.occasion);
  };

  public query ({ caller }) func getRecommendationsSortedByOccasion() : async [Recommendation] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view history");
    };
    switch (recommendationHistory.get(caller)) {
      case (null) { [] };
      case (?recs) { recs.toArray().sort(compareRecommendationsByOccasion) };
    };
  };
};
